/*
 * Glass Object renderer: draws a 3D model, an SVG or an image as a piece of glass with three.js.
 *
 * `createGlassObject({ canvas }, options)` returns `{ setOptions(options), destroy() }`,
 * or `null` when the browser has no WebGL.
 */
import * as THREE from "three";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";

const DEFAULTS = {
  src: null,
  ior: 1.75,
  thickness: 4,
  roughness: 0.25,
  dispersion: 1.5,
  clearcoat: 0.5,
  tint: null,
  tintDensity: 2,
  depth: 0.1,
  bevel: 0.1,
  highlight: "#066aff",
  environmentIntensity: 1,
  background: null,
  backgroundImage: null,
  backgroundToneMapped: true,
  scale: 3,
  xOffset: 0,
  yOffset: 0,
  floatIntensity: 1,
  rotationIntensity: 1,
  floatSpeed: 2,
  orbit: true,
  zoom: false,
  autoRotate: false,
  autoRotateSpeed: 2,
  fov: 55,
  cameraDistance: 4,
  dracoDecoderPath: "https://www.gstatic.com/draco/versioned/decoders/1.5.7/",
};

const BACKDROP_DISTANCE = 60;
const IMAGE_GRID_SIZE = 256;

function resolveOptions(options) {
  const config = { ...DEFAULTS };
  for (const [key, value] of Object.entries(options)) {
    if (!(key in DEFAULTS) || value === null || value === undefined) continue;
    if (typeof value === "number" && Number.isNaN(value)) continue;
    config[key] = value;
  }
  return config;
}

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/* ------------------------------------------------------------------ */
/* Reading the asset                                                   */
/* ------------------------------------------------------------------ */

/** Tells the format from the first bytes, since a URL may have no extension. */
function sniffFormat(bytes) {
  const ascii = (from, length) => String.fromCharCode(...bytes.subarray(from, from + length));

  if (ascii(0, 4) === "glTF") return "glb";
  if (bytes[0] === 0x89 && ascii(1, 3) === "PNG") return "image";
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return "image";
  if (ascii(0, 3) === "GIF") return "image";
  if (ascii(0, 4) === "RIFF" && ascii(8, 4) === "WEBP") return "image";

  const head = new TextDecoder().decode(bytes.subarray(0, 2048)).replace(/^﻿/, "").trimStart();
  if (head.startsWith("{")) return "gltf";
  if (head.startsWith("<")) return "svg";

  throw new Error("Unsupported file format: expected GLB, glTF, SVG, PNG, JPEG, WebP or GIF.");
}

function absoluteBase(src) {
  return new URL(".", new URL(src, document.baseURI)).href;
}

/* ------------------------------------------------------------------ */
/* Turning flat shapes into a solid                                    */
/* ------------------------------------------------------------------ */

function extrudeShapes(shapes, longest, config, material) {
  const total = Math.max(config.depth, 0.001) * longest;
  const bevel = clamp(config.bevel, 0, 1);
  const bevelThickness = bevel * total * 0.5;
  const options = {
    depth: Math.max(total - 2 * bevelThickness, total * 0.001),
    bevelEnabled: bevel > 0,
    bevelThickness,
    bevelSize: bevelThickness,
    bevelOffset: -bevelThickness,
    bevelSegments: 6,
    curveSegments: 16,
    steps: 1,
  };

  let geometry = new THREE.ExtrudeGeometry(shapes, options);
  geometry = toCreasedNormals(geometry, 0.6);
  return new THREE.Mesh(geometry, material);
}

function buildSvg(text, config, material) {
  const data = new SVGLoader().parse(text);
  const shapes = [];

  for (const path of data.paths) {
    const style = path.userData?.style ?? {};
    if (style.fill === "none" || style.visibility === "hidden" || style.fillOpacity === 0) continue;
    shapes.push(...SVGLoader.createShapes(path));
  }
  if (0 === shapes.length) throw new Error("The SVG has no filled shape.");

  const bounds = new THREE.Box2();
  for (const shape of shapes) {
    for (const point of shape.getPoints(8)) bounds.expandByPoint(point);
  }
  const size = bounds.getSize(new THREE.Vector2());
  const longest = Math.max(size.x, size.y);

  const mesh = extrudeShapes(shapes, longest, config, material);
  // SVG coordinates grow downwards.
  mesh.scale.y = -1;
  return { object: mesh, flat: true };
}

async function buildImage(buffer, config, material) {
  const bitmap = await createImageBitmap(new Blob([buffer]));
  const ratio = Math.min(1, IMAGE_GRID_SIZE / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * ratio));
  const height = Math.max(1, Math.round(bitmap.height * ratio));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close?.();
  const pixels = context.getImageData(0, 0, width, height).data;

  // One cell of margin around the picture, so that its border is closed.
  const columns = width + 2;
  const rows = height + 2;
  const filled = new Uint8Array(columns * rows);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (pixels[(y * width + x) * 4 + 3] > 127) filled[(height - y) * columns + x + 1] = 1;
    }
  }

  const shapes = shapesFromGrid(filled, columns, rows);
  if (0 === shapes.length) throw new Error("The image is fully transparent.");

  const mesh = extrudeShapes(shapes, Math.max(width, height), config, material);
  return { object: mesh, flat: true };
}

/**
 * Outlines the filled cells of a grid. Every border between a filled cell and an empty one
 * becomes a directed edge with the filled cell on its left, and the edges are chained into loops:
 * outer borders turn counter-clockwise, holes clockwise.
 */
function shapesFromGrid(filled, columns, rows) {
  const stride = columns + 1;
  const outgoing = new Map();
  const addEdge = (x1, y1, x2, y2) => {
    const from = y1 * stride + x1;
    if (!outgoing.has(from)) outgoing.set(from, []);
    outgoing.get(from).push(y2 * stride + x2);
  };
  const isFilled = (x, y) => x >= 0 && y >= 0 && x < columns && y < rows && 1 === filled[y * columns + x];

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      if (!isFilled(x, y)) continue;
      if (!isFilled(x, y - 1)) addEdge(x, y, x + 1, y);
      if (!isFilled(x + 1, y)) addEdge(x + 1, y, x + 1, y + 1);
      if (!isFilled(x, y + 1)) addEdge(x + 1, y + 1, x, y + 1);
      if (!isFilled(x - 1, y)) addEdge(x, y + 1, x, y);
    }
  }

  const px = (key) => key % stride;
  const py = (key) => Math.floor(key / stride);

  const takeEdge = (from, previous) => {
    const list = outgoing.get(from);
    if (!list || 0 === list.length) return -1;
    if (1 === list.length || previous < 0) return list.pop();

    // Two loops meet here: turn right, so that cells touching by a corner stay apart.
    const inX = px(from) - px(previous);
    const inY = py(from) - py(previous);
    let best = 0;
    let bestCross = Infinity;
    list.forEach((to, index) => {
      const cross = inX * (py(to) - py(from)) - inY * (px(to) - px(from));
      if (cross < bestCross) {
        bestCross = cross;
        best = index;
      }
    });
    return list.splice(best, 1)[0];
  };

  const loops = [];
  for (const start of [...outgoing.keys()]) {
    while (outgoing.get(start)?.length) {
      const points = [[px(start), py(start)]];
      let previous = -1;
      let current = start;
      do {
        const next = takeEdge(current, previous);
        if (next < 0) break;
        previous = current;
        current = next;
        if (current !== start) points.push([px(current), py(current)]);
      } while (current !== start);
      if (points.length >= 3) loops.push(points);
    }
  }

  const outers = [];
  const holes = [];
  for (const loop of loops) {
    let points = simplifyLoop(loop, 0.75);
    if (points.length > 8) points = smoothLoop(points);
    if (points.length < 3) continue;
    const area = signedArea(points);
    if (area > 0) outers.push({ points, area });
    else if (area < 0) holes.push({ points, area: -area });
  }

  const shapes = outers.map(({ points }) => new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x - 1, y - 1))));
  for (const hole of holes) {
    let owner = -1;
    outers.forEach((outer, index) => {
      if (!containsPoint(outer.points, hole.points[0])) return;
      if (-1 === owner || outer.area < outers[owner].area) owner = index;
    });
    if (owner >= 0) shapes[owner].holes.push(new THREE.Path(hole.points.map(([x, y]) => new THREE.Vector2(x - 1, y - 1))));
  }
  return shapes;
}

function signedArea(points) {
  let sum = 0;
  for (let i = 0; i < points.length; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[(i + 1) % points.length];
    sum += x1 * y2 - x2 * y1;
  }
  return sum / 2;
}

function containsPoint(polygon, [x, y]) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** Ramer-Douglas-Peucker on a closed loop. */
function simplifyLoop(points, tolerance) {
  if (points.length < 4) return points;

  let far = 0;
  let farDistance = -1;
  for (let i = 1; i < points.length; i++) {
    const distance = (points[i][0] - points[0][0]) ** 2 + (points[i][1] - points[0][1]) ** 2;
    if (distance > farDistance) {
      farDistance = distance;
      far = i;
    }
  }

  const first = simplifyLine(points.slice(0, far + 1), tolerance);
  const second = simplifyLine([...points.slice(far), points[0]], tolerance);
  return [...first.slice(0, -1), ...second.slice(0, -1)];
}

function simplifyLine(points, tolerance) {
  if (points.length < 3) return points;

  const [ax, ay] = points[0];
  const [bx, by] = points[points.length - 1];
  const length = Math.hypot(bx - ax, by - ay) || 1;
  let index = 0;
  let max = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const distance = Math.abs((bx - ax) * (ay - points[i][1]) - (ax - points[i][0]) * (by - ay)) / length;
    if (distance > max) {
      max = distance;
      index = i;
    }
  }
  if (max <= tolerance) return [points[0], points[points.length - 1]];

  const left = simplifyLine(points.slice(0, index + 1), tolerance);
  const right = simplifyLine(points.slice(index), tolerance);
  return [...left.slice(0, -1), ...right];
}

/** One pass of corner cutting, so that curves traced on a grid do not look faceted. */
function smoothLoop(points) {
  const result = [];
  for (let i = 0; i < points.length; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[(i + 1) % points.length];
    result.push([0.75 * x1 + 0.25 * x2, 0.75 * y1 + 0.25 * y2], [0.25 * x1 + 0.75 * x2, 0.25 * y1 + 0.75 * y2]);
  }
  return result;
}

/* ------------------------------------------------------------------ */
/* The studio                                                          */
/* ------------------------------------------------------------------ */

/** Builds the reflections the glass shows: a dark room, soft white panels and a ring of colored light. */
function buildEnvironment(renderer, highlight) {
  const studio = new THREE.Scene();
  const disposables = [];

  const add = (geometry, color, intensity, position, lookAt = true) => {
    const material = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.copy(position);
    if (lookAt) mesh.lookAt(0, 0, 0);
    studio.add(mesh);
    disposables.push(geometry, material);
  };

  const room = new THREE.SphereGeometry(12, 32, 16);
  const roomMaterial = new THREE.MeshBasicMaterial({ color: 0x0b0d14, side: THREE.BackSide, toneMapped: false });
  studio.add(new THREE.Mesh(room, roomMaterial));
  disposables.push(room, roomMaterial);

  add(new THREE.PlaneGeometry(10, 5), 0xffffff, 6, new THREE.Vector3(0, 9, 3));
  add(new THREE.PlaneGeometry(4, 9), 0xffffff, 3, new THREE.Vector3(-9, 1, 3));
  add(new THREE.PlaneGeometry(4, 9), 0xdfe8ff, 2.5, new THREE.Vector3(9, 1, -2));
  add(new THREE.PlaneGeometry(12, 12), 0x8a93a8, 0.6, new THREE.Vector3(0, -9, 0));
  add(new THREE.TorusGeometry(6, 0.3, 12, 64), highlight, 9, new THREE.Vector3(0, 0, 8), false);

  const generator = new THREE.PMREMGenerator(renderer);
  const target = generator.fromScene(studio, 0.02);
  generator.dispose();
  for (const item of disposables) item.dispose();
  return target;
}

/* ------------------------------------------------------------------ */
/* The renderer                                                        */
/* ------------------------------------------------------------------ */

export function createGlassObject({ canvas }, { onLoad, onError, ...initial } = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    return null;
  }

  let config = resolveOptions(initial);
  let destroyed = false;
  let dirty = true;
  let visible = true;
  let frame = 0;
  let lastTime = performance.now();
  let floatTime = 0;
  let loadToken = 0;
  let source = null;
  let holder = null;
  let assetSize = null;
  let assetFlat = false;
  let environment = null;
  let backdropTexture = null;
  let backdropToken = 0;
  let zoomFactor = 1;
  let velocityX = 0;
  let velocityY = 0;
  let dracoLoader = null;
  const pointers = new Map();
  let pinchDistance = 0;

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(config.fov, 1, 0.1, 200);
  scene.add(camera);

  // Floating and rocking move `root`, dragging and the slow turn move `pivot`.
  const root = new THREE.Group();
  const pivot = new THREE.Group();
  root.add(pivot);
  scene.add(root);

  const material = new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, transmission: 1 });

  const backdrop = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ depthWrite: false, depthTest: false }),
  );
  backdrop.position.z = -BACKDROP_DISTANCE;
  backdrop.renderOrder = -1;
  backdrop.visible = false;
  camera.add(backdrop);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const invalidate = () => {
    dirty = true;
  };
  reducedMotion.addEventListener("change", invalidate);

  /* ---- applying the options ---- */

  function applyMaterial() {
    material.ior = clamp(config.ior, 1, 2.333);
    material.thickness = Math.max(config.thickness, 0);
    material.roughness = clamp(config.roughness, 0, 1);
    material.dispersion = Math.max(config.dispersion, 0);
    material.clearcoat = clamp(config.clearcoat, 0, 1);
    material.clearcoatRoughness = 0.1;

    // Over a transparent canvas there is nothing to refract, and a transmissive material would
    // be transparent too: the glass is drawn as a tinted translucent solid instead.
    const refracts = Boolean(config.background || config.backgroundImage);
    material.transmission = refracts ? 1 : 0;
    material.transparent = !refracts;
    material.opacity = refracts ? 1 : clamp((config.tint ? 0.3 : 0.12) + 0.1 * config.tintDensity * (config.tint ? 1 : 0), 0.05, 0.9);
    material.color.set(!refracts && config.tint ? config.tint : 0xffffff);

    if (config.tint) {
      material.attenuationColor.set(config.tint);
      material.attenuationDistance = 1 / Math.max(config.tintDensity, 0.01);
    } else {
      material.attenuationColor.set(0xffffff);
      material.attenuationDistance = Infinity;
    }
    material.needsUpdate = true;
  }

  function applyEnvironment(rebuild) {
    if (rebuild || !environment) {
      environment?.dispose();
      environment = buildEnvironment(renderer, config.highlight);
      scene.environment = environment.texture;
    }
    scene.environmentIntensity = Math.max(config.environmentIntensity, 0);
  }

  function applyBackground(reload) {
    if (config.background) renderer.setClearColor(new THREE.Color(config.background), 1);
    else renderer.setClearColor(0x000000, 0);

    backdrop.material.toneMapped = false !== config.backgroundToneMapped;
    backdrop.material.needsUpdate = true;

    if (!reload) return;
    const token = ++backdropToken;
    backdropTexture?.dispose();
    backdropTexture = null;
    backdrop.visible = false;
    backdrop.material.map = null;
    if (!config.backgroundImage) return;

    new THREE.TextureLoader().load(
      config.backgroundImage,
      (texture) => {
        if (destroyed || token !== backdropToken) {
          texture.dispose();
          return;
        }
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
        backdropTexture = texture;
        backdrop.material.map = texture;
        backdrop.material.needsUpdate = true;
        backdrop.visible = true;
        layout();
      },
      undefined,
      (error) => {
        if (!destroyed && token === backdropToken) onError?.(error);
      },
    );
  }

  function applyInteraction() {
    canvas.style.touchAction = config.zoom ? "none" : config.orbit ? "pan-y" : "";
    canvas.style.cursor = config.orbit ? "grab" : "";
    if (!config.zoom) zoomFactor = 1;
  }

  /** Sizes the canvas, the camera, the backdrop and the object. */
  function layout() {
    const width = Math.max(canvas.clientWidth, 1);
    const height = Math.max(canvas.clientHeight, 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);

    camera.aspect = width / height;
    camera.fov = config.fov;
    camera.position.set(0, 0, config.cameraDistance * zoomFactor);
    camera.updateProjectionMatrix();

    const halfTan = Math.tan(THREE.MathUtils.degToRad(config.fov) / 2);
    const backdropHeight = 2 * BACKDROP_DISTANCE * halfTan;
    backdrop.scale.set(backdropHeight * camera.aspect, backdropHeight, 1);

    // The backdrop covers the canvas, like `background-size: cover`.
    if (backdropTexture) {
      const image = backdropTexture.image;
      const imageAspect = (image.naturalWidth || image.width) / (image.naturalHeight || image.height) || 1;
      if (imageAspect > camera.aspect) {
        backdropTexture.repeat.set(camera.aspect / imageAspect, 1);
      } else {
        backdropTexture.repeat.set(1, imageAspect / camera.aspect);
      }
      backdropTexture.offset.set((1 - backdropTexture.repeat.x) / 2, (1 - backdropTexture.repeat.y) / 2);
    }

    if (holder) {
      const longest = assetFlat ? Math.max(assetSize.x, assetSize.y) : Math.max(assetSize.x, assetSize.y, assetSize.z);
      const factor = config.scale / (longest || 1);
      holder.scale.setScalar(factor);

      // Keep the object inside a narrow or short canvas.
      const viewHeight = 2 * config.cameraDistance * halfTan;
      const viewWidth = viewHeight * camera.aspect;
      const fit = Math.min(1, (viewWidth * 0.92) / (assetSize.x * factor || 1), (viewHeight * 0.92) / (assetSize.y * factor || 1));
      root.scale.setScalar(fit);
    }

    root.position.x = config.xOffset;
    invalidate();
  }

  /* ---- loading the asset ---- */

  function disposeAsset() {
    if (!holder) return;
    pivot.remove(holder);
    holder.traverse((child) => {
      if (child.isMesh) child.geometry.dispose();
    });
    holder = null;
  }

  async function readSource() {
    if (source && source.src === config.src) return source;

    const response = await fetch(config.src);
    if (!response.ok) throw new Error(`Cannot load ${config.src} (${response.status})`);
    const buffer = await response.arrayBuffer();
    source = { src: config.src, buffer, format: sniffFormat(new Uint8Array(buffer)) };
    return source;
  }

  function parseGltf(data) {
    const loader = new GLTFLoader();
    dracoLoader ??= new DRACOLoader();
    dracoLoader.setDecoderPath(config.dracoDecoderPath);
    loader.setDRACOLoader(dracoLoader);
    return new Promise((resolve, reject) => loader.parse(data, absoluteBase(config.src), resolve, reject));
  }

  async function buildAsset({ buffer, format }) {
    if ("svg" === format) return buildSvg(new TextDecoder().decode(buffer), config, material);
    if ("image" === format) return buildImage(buffer, config, material);

    const gltf = await parseGltf("gltf" === format ? new TextDecoder().decode(buffer) : buffer);
    gltf.scene.traverse((child) => {
      if (!child.isMesh) return;
      const old = Array.isArray(child.material) ? child.material : [child.material];
      for (const item of old) {
        for (const value of Object.values(item)) if (value?.isTexture) value.dispose();
        item.dispose();
      }
      child.material = material;
    });
    return { object: gltf.scene, flat: false };
  }

  async function loadAsset() {
    const token = ++loadToken;
    if (!config.src) {
      disposeAsset();
      invalidate();
      return;
    }

    try {
      const data = await readSource();
      const asset = await buildAsset(data);
      if (destroyed || token !== loadToken) {
        asset.object.traverse((child) => child.isMesh && child.geometry.dispose());
        return;
      }

      disposeAsset();
      const box = new THREE.Box3().setFromObject(asset.object);
      assetSize = box.getSize(new THREE.Vector3());
      assetFlat = asset.flat;
      asset.object.position.sub(box.getCenter(new THREE.Vector3()));

      holder = new THREE.Group();
      holder.add(asset.object);
      pivot.add(holder);
      layout();
      renderer.render(scene, camera);
      onLoad?.();
    } catch (error) {
      if (!destroyed && token === loadToken) onError?.(error);
    }
  }

  /* ---- animation ---- */

  function tick(now) {
    frame = requestAnimationFrame(tick);
    const delta = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;
    if (!visible || document.hidden || !holder) return;

    const animated = !reducedMotion.matches;
    let moving = false;

    if (animated) {
      floatTime += delta * config.floatSpeed;
      root.position.y = config.yOffset + Math.sin(floatTime) * 0.1 * config.floatIntensity;
      root.rotation.x = Math.cos(floatTime / 2) * 0.12 * config.rotationIntensity;
      root.rotation.y = Math.sin(floatTime / 4) * 0.2 * config.rotationIntensity;
      root.rotation.z = Math.sin(floatTime / 4) * 0.05 * config.rotationIntensity;
      if (config.autoRotate && 0 === pointers.size) pivot.rotation.y += config.autoRotateSpeed * 0.105 * delta;
      moving = true;
    } else {
      root.position.y = config.yOffset;
      root.rotation.set(0, 0, 0);
    }

    // The turn given by the last drag fades out.
    if (0 === pointers.size && (Math.abs(velocityX) > 1e-4 || Math.abs(velocityY) > 1e-4)) {
      pivot.rotation.y += velocityX;
      pivot.rotation.x = clamp(pivot.rotation.x + velocityY, -1.2, 1.2);
      const decay = Math.exp(-delta * 4);
      velocityX *= decay;
      velocityY *= decay;
      moving = true;
    }

    if (moving || dirty) {
      dirty = false;
      renderer.render(scene, camera);
    }
  }

  /* ---- pointer ---- */

  const onPointerDown = (event) => {
    if (!config.orbit && !config.zoom) return;
    canvas.setPointerCapture?.(event.pointerId);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    velocityX = velocityY = 0;
    if (2 === pointers.size) pinchDistance = pointerDistance();
    if (config.orbit) canvas.style.cursor = "grabbing";
  };

  const onPointerMove = (event) => {
    const pointer = pointers.get(event.pointerId);
    if (!pointer) return;

    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    pointer.x = event.clientX;
    pointer.y = event.clientY;

    if (2 === pointers.size && config.zoom) {
      const distance = pointerDistance();
      if (pinchDistance > 0) setZoom(zoomFactor * (pinchDistance / distance));
      pinchDistance = distance;
    } else if (1 === pointers.size && config.orbit) {
      velocityX = dx * 0.008;
      velocityY = dy * 0.008;
      pivot.rotation.y += velocityX;
      pivot.rotation.x = clamp(pivot.rotation.x + velocityY, -1.2, 1.2);
      invalidate();
    }
  };

  const onPointerUp = (event) => {
    pointers.delete(event.pointerId);
    pinchDistance = 0;
    if (config.orbit) canvas.style.cursor = "grab";
  };

  const onWheel = (event) => {
    if (!config.zoom) return;
    event.preventDefault();
    setZoom(zoomFactor * Math.exp(event.deltaY * 0.001));
  };

  function pointerDistance() {
    const [a, b] = [...pointers.values()];
    return Math.hypot(a.x - b.x, a.y - b.y) || 1;
  }

  function setZoom(value) {
    zoomFactor = clamp(value, 0.4, 2.5);
    camera.position.z = config.cameraDistance * zoomFactor;
    invalidate();
  }

  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointercancel", onPointerUp);
  canvas.addEventListener("wheel", onWheel, { passive: false });

  const resizeObserver = new ResizeObserver(layout);
  resizeObserver.observe(canvas);
  const intersectionObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) invalidate();
  });
  intersectionObserver.observe(canvas);

  /* ---- start ---- */

  applyMaterial();
  applyEnvironment(true);
  applyBackground(true);
  applyInteraction();
  layout();
  loadAsset();
  frame = requestAnimationFrame(tick);

  return {
    setOptions(options) {
      const previous = config;
      config = resolveOptions(options);
      const changed = (...keys) => keys.some((key) => previous[key] !== config[key]);

      applyMaterial();
      applyEnvironment(changed("highlight"));
      applyBackground(changed("backgroundImage"));
      applyInteraction();
      layout();
      if (changed("src", "depth", "bevel", "dracoDecoderPath")) loadAsset();
    },

    destroy() {
      destroyed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      reducedMotion.removeEventListener("change", invalidate);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      canvas.removeEventListener("wheel", onWheel);
      canvas.style.touchAction = "";
      canvas.style.cursor = "";

      disposeAsset();
      material.dispose();
      backdrop.geometry.dispose();
      backdrop.material.dispose();
      backdropTexture?.dispose();
      environment?.dispose();
      dracoLoader?.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
