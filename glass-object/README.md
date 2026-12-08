# Glass Object

Turns a 3D model, an SVG or an image with a transparent background into a piece of glass that floats and refracts what is behind it.

```twig {"preview":true}
<twig:GlassObject class="h-80 max-w-md rounded-panel overflow-hidden" label="Oddwhy mark in glass" backgroundImage="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='800'%3E%3Crect width='1200' height='800' fill='%230b1020'/%3E%3Ccircle cx='330' cy='260' r='230' fill='%2316e5b3'/%3E%3Ccircle cx='820' cy='520' r='280' fill='%230084ff'/%3E%3Ccircle cx='900' cy='180' r='120' fill='%231624ff'/%3E%3Crect x='0' y='140' width='1200' height='6' fill='white' opacity='.35'/%3E%3Crect x='0' y='230' width='1200' height='6' fill='white' opacity='.35'/%3E%3Crect x='0' y='320' width='1200' height='6' fill='white' opacity='.35'/%3E%3Crect x='0' y='410' width='1200' height='6' fill='white' opacity='.35'/%3E%3Crect x='0' y='500' width='1200' height='6' fill='white' opacity='.35'/%3E%3Crect x='0' y='590' width='1200' height='6' fill='white' opacity='.35'/%3E%3Crect x='0' y='680' width='1200' height='6' fill='white' opacity='.35'/%3E%3C/svg%3E" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 348 338'%3E%3Cpath fill-rule='evenodd' d='M302.333 247.589A38 38 0 0 0 271 285.086A163 163 0 1 1 302.333 247.589Z M45 199C28 173 67 122 129 83C191 44 254 30 271 56C288 82 249 133 187 172C125 211 62 225 45 199Z M281 285a28 28 0 1 0 56 0a28 28 0 1 0 -56 0Z'/%3E%3C/svg%3E" />
```

## Installation

::: installation

## Usage

```twig
<twig:GlassObject src="{{ asset('images/logo.svg') }}" />
```

The component draws with [three.js](https://threejs.org) and needs WebGL. SVG files and transparent images are extruded into a solid. Drag to turn the object on itself. Set `bevelSegments` to 1 for a prism with flat, sharp facets. The animations stop when the visitor asks for reduced motion.

## Examples

### Tinted

Without a backdrop the canvas is transparent. A tint keeps the glass visible on a light page, and the object turns on its own.

```twig {"preview":true}
<twig:GlassObject class="h-80 max-w-md" label="Tinted mark" tint="#095eff" autoRotate="{{ true }}" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 348 338'%3E%3Cpath fill-rule='evenodd' d='M302.333 247.589A38 38 0 0 0 271 285.086A163 163 0 1 1 302.333 247.589Z M45 199C28 173 67 122 129 83C191 44 254 30 271 56C288 82 249 133 187 172C125 211 62 225 45 199Z M281 285a28 28 0 1 0 56 0a28 28 0 1 0 -56 0Z'/%3E%3C/svg%3E" />
```

## API Reference

::: api-reference
