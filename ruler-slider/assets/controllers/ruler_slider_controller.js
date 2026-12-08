/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['area', 'tape', 'output', 'input'];

    static values = {
        min: Number,
        max: Number,
        step: { type: Number, default: 1 },
        spacing: { type: Number, default: 10 },
    };

    connect() {
        this.value = Number(this.areaTarget.getAttribute('aria-valuenow'));
    }

    start(event) {
        this.areaTarget.setPointerCapture(event.pointerId);
        this.origin = { x: event.clientX, value: this.value };
        this.tapeTarget.style.transition = 'none';
    }

    drag(event) {
        if (this.origin) {
            this.#set(this.origin.value - ((event.clientX - this.origin.x) / this.spacingValue) * this.stepValue);
        }
    }

    end() {
        this.origin = null;
        this.tapeTarget.style.transition = 'translate 300ms';
        this.#set(this.value);
    }

    keys(event) {
        const moves = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -10, PageUp: 10 };
        if (event.key in moves) {
            event.preventDefault();
            this.#set(this.value + moves[event.key] * this.stepValue);
        }
    }

    #set(raw) {
        const clamped = Math.min(this.maxValue, Math.max(this.minValue, raw));
        const value = Number((Math.round((clamped - this.minValue) / this.stepValue) * this.stepValue + this.minValue).toFixed(6));

        this.value = value;
        this.tapeTarget.style.translate = `${-((value - this.minValue) / this.stepValue) * this.spacingValue}px 0`;
        this.outputTarget.textContent = value;
        this.areaTarget.setAttribute('aria-valuenow', value);
        if (this.hasInputTarget) {
            this.inputTarget.value = value;
        }
        this.dispatch('change', { detail: { value } });
    }
}
