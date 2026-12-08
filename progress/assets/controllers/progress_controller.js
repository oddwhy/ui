/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Moves the bar and counts the percentage when `data-progress-percent-value`
 * changes, whether a script or a Live Component re-render changed it.
 */
export default class extends Controller {
    static targets = ['fill', 'count'];

    static values = {
        percent: Number,
    };

    percentValueChanged(percent, previous) {
        const value = Math.min(100, Math.max(0, percent));

        this.element.toggleAttribute('data-complete', value >= 100);
        this.element.setAttribute('aria-valuetext', `${value}%`);
        this.element.setAttribute('aria-valuenow', (value / 100) * Number(this.element.getAttribute('aria-valuemax')));
        this.fillTarget.style.translate = `${value - 100}% 0`;

        if (this.hasCountTarget) {
            this.#count(previous === undefined || previous === '' ? value : Number(previous), value);
        }
    }

    disconnect() {
        cancelAnimationFrame(this.frame);
    }

    #count(from, to) {
        cancelAnimationFrame(this.frame);

        if (from === to || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            this.countTarget.textContent = `${to}%`;
            return;
        }

        const start = performance.now();
        const step = (now) => {
            const t = Math.min(1, (now - start) / 480);
            this.countTarget.textContent = `${Math.round(from + (to - from) * (1 - (1 - t) ** 3))}%`;
            if (t < 1) {
                this.frame = requestAnimationFrame(step);
            }
        };
        this.frame = requestAnimationFrame(step);
    }
}
