/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static values = {
        value: Number,
        decimals: Number,
        prefix: String,
        suffix: String,
    };

    valueValueChanged(value, previous) {
        const from = previous === undefined || previous === '' ? 0 : Number(previous);
        cancelAnimationFrame(this.frame);

        const format = new Intl.NumberFormat('en-US', { minimumFractionDigits: this.decimalsValue, maximumFractionDigits: this.decimalsValue });
        const write = (n) => (this.element.textContent = `${this.prefixValue}${format.format(n)}${this.suffixValue}`);

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            write(value);
            return;
        }

        const start = performance.now();
        const step = (now) => {
            const t = Math.min(1, (now - start) / 700);
            write(from + (value - from) * (1 - (1 - t) ** 3));
            if (t < 1) {
                this.frame = requestAnimationFrame(step);
            }
        };
        this.frame = requestAnimationFrame(step);
    }

    disconnect() {
        cancelAnimationFrame(this.frame);
    }
}
