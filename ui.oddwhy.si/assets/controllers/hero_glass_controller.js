/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * The canvas of the landing page is taller than the hero, so that its gradient goes on under the next
 * section without an edge. This draws the backdrop and sets the view so that the hero looks as if the
 * canvas had its size, and places the object: beside the text on a wide screen, large behind it on a small one.
 */
export default class extends Controller {
    static targets = ['hero', 'glass'];

    static values = {
        light: String,
        dark: String,
        // The dark drawing with the colors the scene gives it, for CSS.
        darkFlat: String,
    };

    connect() {
        this.drawings = new Map();
        this.frames = new Map();
        this.themeObserver = new MutationObserver(this.update);
        this.themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
        this.sizeObserver = new ResizeObserver(this.update);
        this.sizeObserver.observe(this.heroTarget);
        // Never leave the glass hidden if it was ready before this controller.
        this.timeout = setTimeout(() => this.ready(), 4000);
    }

    disconnect() {
        this.themeObserver.disconnect();
        this.sizeObserver.disconnect();
        clearTimeout(this.timeout);
        this.#forget();
    }

    ready() {
        this.element.classList.add('is-ready');
    }

    update = async () => {
        const width = this.heroTarget.clientWidth;
        const heroHeight = this.heroTarget.clientHeight;
        const canvasHeight = this.glassTarget.clientHeight;
        const aspect = width / heroHeight;
        const wide = width >= 768;
        // The renderer widens the view of a canvas that is taller than wide.
        const widening = (ratio) => (ratio < 1 ? (1 + 0.25 * (1 - ratio)) / ratio : 1);
        // Half of the height of the hero seen from one unit away, with 55° of view.
        const half = Math.tan((55 * Math.PI) / 360) * widening(aspect);
        // Height of the hero at the distance of the object, in scene units.
        const height = 8 * half;
        const round = (value) => Math.round(value * 100) / 100;
        // On a small screen the object is a little wider than the screen.
        const scale = wide ? 3 : round(height * aspect * 1.05);

        const dark = document.documentElement.classList.contains('dark');
        const size = [width, heroHeight, canvasHeight];
        const [behind, backgroundImage] = await Promise.all([
            this.#draw(dark ? this.darkFlatValue : this.lightValue, ...size),
            this.#draw(dark ? this.darkValue : this.lightValue, ...size),
        ]);
        // The theme or the size may have changed while the drawings were fetched.
        if (dark !== document.documentElement.classList.contains('dark') || canvasHeight !== this.glassTarget.clientHeight || width !== this.heroTarget.clientWidth) {
            return;
        }
        // The same picture as the canvas, so that the colors do not change when the object appears.
        this.glassTarget.parentElement.style.backgroundImage = `url("${behind}")`;

        const options = JSON.stringify({
            ...JSON.parse(this.glassTarget.dataset.glassObjectOptionsValue),
            backgroundImage,
            // Light keeps the colors of the file; dark takes the deeper ones of the scene.
            backgroundToneMapped: dark,
            fov: round((360 / Math.PI) * Math.atan((half * canvasHeight) / heroHeight / widening(width / canvasHeight))),
            scale,
            xOffset: wide ? round(Math.max(0, Math.min(1.8, (height * aspect) / 2 - scale / 2 - 0.25))) : 0,
            // The renderer lifts the object by 0.3: on a small screen it goes down, behind the headline.
            yOffset: wide ? 0 : round(-0.3 - 0.04 * height),
        });

        if (options !== this.glassTarget.dataset.glassObjectOptionsValue) {
            this.glassTarget.dataset.glassObjectOptionsValue = options;
        }
    };

    /**
     * Frames the drawing of 1600×1000 as CSS "cover" does in the hero, and shows more of it above and below.
     */
    async #draw(url, width, heroHeight, canvasHeight) {
        const key = [url, width, heroHeight, canvasHeight].join(' ');
        if (!this.frames.has(key)) {
            if (!this.drawings.has(url)) {
                this.drawings.set(url, fetch(url).then((response) => response.text()));
            }

            this.frames.set(key, this.drawings.get(url).then((drawing) => {
                const unit = Math.max(width / 1600, heroHeight / 1000);
                const viewBox = [(1600 - width / unit) / 2, 500 - canvasHeight / unit / 2, width / unit, canvasHeight / unit];
                const size = Math.min(1, 1600 / width);
                const svg = drawing.replace(/<svg[^>]*>/, `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(width * size)}" height="${Math.round(canvasHeight * size)}" viewBox="${viewBox.join(' ')}">`);

                return URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
            }));
        }

        return this.frames.get(key);
    }

    #forget() {
        this.frames.forEach((frame) => frame.then(URL.revokeObjectURL));
        this.frames.clear();
    }
}
