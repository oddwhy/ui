/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['number'];

    static values = {
        value: Number,
        suffix: String,
    };

    connect() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        this.observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                this.observer.disconnect();
                this.#count();
            }
        });
        this.observer.observe(this.element);
    }

    disconnect() {
        this.observer?.disconnect();
        cancelAnimationFrame(this.frame);
    }

    #count() {
        const digits = Number.isInteger(this.valueValue) ? 0 : 1;
        const format = new Intl.NumberFormat('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
        const start = performance.now();
        const step = (now) => {
            const t = Math.min(1, (now - start) / 700);
            this.numberTarget.textContent = `${format.format(this.valueValue * (1 - (1 - t) ** 3))}${this.suffixValue}`;
            if (t < 1) {
                this.frame = requestAnimationFrame(step);
            }
        };
        this.frame = requestAnimationFrame(step);
    }
}
