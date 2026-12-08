/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Gives the glass of the landing page the backdrop of the current theme, and a place that fits the screen.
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
        const scale = wide ? 2.7 : 2.4;
        const dark = document.documentElement.classList.contains('dark');
        // The camera sees about 2.08 scene units on each side of the center, times the aspect ratio.
        const options = JSON.stringify({
            ...JSON.parse(this.glassTarget.dataset.glassObjectOptionsValue),
            backgroundImage: dark ? this.darkValue : this.lightValue,
            // The reflections come from the backdrop: a dark one needs to be brightened.
            environmentIntensity: dark ? 3 : 1,
            scale,
            xOffset: wide ? Math.round(Math.max(0, Math.min(1.8, 2.08 * aspect - scale / 2 - 0.25)) * 100) / 100 : 0,
            yOffset: wide ? 0.15 : 1.9,
        });

        if (options !== this.glassTarget.dataset.glassObjectOptionsValue) {
            this.glassTarget.dataset.glassObjectOptionsValue = options;
        }
    };
}
