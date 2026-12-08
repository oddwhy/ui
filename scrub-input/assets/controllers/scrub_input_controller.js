/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Small calculator for + - * / and parentheses, so typed expressions never go through eval().
 */
function calculate(source) {
    const tokens = source.replace(/,/g, '.').match(/\d*\.?\d+|[()+\-*/]/g) ?? [];
    let position = 0;
    const peek = () => tokens[position];
    const next = () => tokens[position++];
    const factor = () => {
        const token = next();
        if (token === '(') {
            const value = sum();
            next();
            return value;
        }
        return token === '-' ? -factor() : Number(token);
    };
    const product = () => {
        let value = factor();
        while (peek() === '*' || peek() === '/') {
            value = next() === '*' ? value * factor() : value / factor();
        }
        return value;
    };
    const sum = () => {
        let value = product();
        while (peek() === '+' || peek() === '-') {
            value = next() === '+' ? value + product() : value - product();
        }
        return value;
    };
    return tokens.length ? sum() : Number.NaN;
}

export default class extends Controller {
    static targets = ['handle', 'input'];

    static values = {
        min: { type: Number, default: -Number.MAX_SAFE_INTEGER },
        max: { type: Number, default: Number.MAX_SAFE_INTEGER },
        step: { type: Number, default: 1 },
    };

    connect() {
        this.initial = Number(this.inputTarget.value) || 0;
        this.previous = this.initial;
    }

    start(event) {
        const handle = this.handleTarget;
        const stop = new AbortController();
        let origin = event.clientX;
        const from = Number(this.inputTarget.value) || 0;
        handle.setPointerCapture(event.pointerId);

        handle.addEventListener(
            'pointermove',
            (move) => this.#set(from + Math.round((move.clientX - origin) / 2) * this.stepValue * (move.shiftKey ? 10 : 1)),
            { signal: stop.signal },
        );
        handle.addEventListener('pointerup', () => stop.abort(), { signal: stop.signal });
    }

    commit() {
        const value = calculate(this.inputTarget.value);
        this.#set(Number.isFinite(value) ? value : this.previous);
    }

    keys(event) {
        if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
            event.preventDefault();
            this.#set(this.previous + (event.key === 'ArrowUp' ? 1 : -1) * this.stepValue * (event.shiftKey ? 10 : 1));
        } else if (event.key === 'Enter') {
            this.commit();
        }
    }

    reset() {
        this.#set(this.initial);
    }

    #set(raw) {
        const value = Number(Math.min(this.maxValue, Math.max(this.minValue, raw)).toFixed(4));
        this.previous = value;
        this.inputTarget.value = value;
        this.dispatch('change', { detail: { value } });
    }
}
