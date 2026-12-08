/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Steps the number with the buttons (hold to repeat), the arrows and Page keys, and keeps it in range.
 */
export default class extends Controller {
    static targets = ['input', 'down', 'up', 'limit'];

    static values = {
        min: Number,
        max: { type: Number, default: Number.MAX_SAFE_INTEGER },
        step: { type: Number, default: 1 },
    };

    connect() {
        this.#sync(Number(this.inputTarget.value) || this.minValue, false);
    }

    disconnect() {
        this.release();
    }

    hold(event) {
        if (event.button !== 0) {
            return;
        }

        const direction = event.params.direction;
        this.#add(direction * this.stepValue);
        this.delay = setTimeout(() => {
            this.repeat = setInterval(() => this.#add(direction * this.stepValue), 80);
        }, 400);
    }

    release() {
        clearTimeout(this.delay);
        clearInterval(this.repeat);
    }

    nudge(event) {
        event.preventDefault();
        this.#add(event.params.direction * this.stepValue);
    }

    keys(event) {
        const steps = { ArrowUp: 1, ArrowDown: -1, PageUp: 10, PageDown: -10 };
        if (event.key in steps) {
            event.preventDefault();
            this.#add(steps[event.key] * this.stepValue);
        }
    }

    commit() {
        const typed = Number(this.inputTarget.value.replace(',', '.'));
        this.#sync(Number.isFinite(typed) ? typed : this.minValue, false);
    }

    #add(delta) {
        this.#sync(Number(this.inputTarget.value) + delta, true);
    }

    #sync(raw, notify) {
        const value = Math.min(this.maxValue, Math.max(this.minValue, Number(raw.toFixed(6))));
        const changed = String(value) !== this.inputTarget.value;

        this.inputTarget.value = value;
        this.inputTarget.size = Math.max(1, String(value).length);
        this.inputTarget.setAttribute('aria-valuenow', value);
        this.downTarget.disabled = value <= this.minValue;
        this.upTarget.disabled = value >= this.maxValue;
        this.limitTarget.textContent = raw > this.maxValue ? `Max ${this.maxValue}` : raw < this.minValue ? `Min ${this.minValue}` : '';

        if (notify && changed) {
            this.inputTarget.dispatchEvent(new Event('change', { bubbles: true }));
        }
    }
}
