/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Gives the glass of the landing page the backdrop of the current theme, and a place that fits the screen:
 * beside the text on a wide screen, large behind it on a small one.
 */
export default class extends Controller {
    static targets = ['glass'];

    static values = {
        light: String,
        dark: String,
    };

    connect() {
        this.themeObserver = new MutationObserver(this.update);
        this.themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
        this.sizeObserver = new ResizeObserver(this.update);
        this.sizeObserver.observe(this.element);
        // Never leave the glass hidden if it was ready before this controller.
        this.timeout = setTimeout(() => this.ready(), 4000);
    }

    disconnect() {
        this.themeObserver.disconnect();
        this.sizeObserver.disconnect();
        clearTimeout(this.timeout);
    }

    ready() {
        this.element.classList.add('is-ready');
    }

    update = () => {
        const aspect = this.element.clientWidth / this.element.clientHeight;
        const wide = this.element.clientWidth >= 768;
        // Height seen at the distance of the object, in scene units. The renderer widens the view
        // of a canvas that is taller than wide.
        const height = 8 * Math.tan((55 * Math.PI) / 360) * (aspect < 1 ? (1 + 0.25 * (1 - aspect)) / aspect : 1);
        const round = (value) => Math.round(value * 100) / 100;
        // On a small screen the object is a little wider than the screen.
        const scale = wide ? 3 : round(height * aspect * 1.05);
        const options = JSON.stringify({
            ...JSON.parse(this.glassTarget.dataset.glassObjectOptionsValue),
            backgroundImage: document.documentElement.classList.contains('dark') ? this.darkValue : this.lightValue,
            scale,
            xOffset: wide ? round(Math.max(0, Math.min(1.8, (height * aspect) / 2 - scale / 2 - 0.25))) : 0,
            // The renderer lifts the object by 0.3: on a small screen it goes down, behind the headline.
            yOffset: wide ? 0 : round(-0.3 - 0.04 * height),
        });

        if (options !== this.glassTarget.dataset.glassObjectOptionsValue) {
            this.glassTarget.dataset.glassObjectOptionsValue = options;
        }
    };
}
