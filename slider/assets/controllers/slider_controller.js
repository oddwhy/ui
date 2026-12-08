/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['input', 'output', 'fill', 'bubble'];

    static values = {
        prefix: String,
        suffix: String,
    };

    update() {
        const input = this.inputTarget;
        const ratio = (input.value - input.min) / (input.max - input.min || 1);
        const text = `${this.prefixValue}${input.value}${this.suffixValue}`;

        this.fillTarget.style.width = `${ratio * 100}%`;
        this.bubbleTarget.style.left = `calc(${ratio * 100}% + ${11 - ratio * 22}px)`;
        this.bubbleTarget.textContent = text;
        this.outputTarget.textContent = text;
    }

    jump({ params: { value } }) {
        this.inputTarget.value = value;
        this.inputTarget.dispatchEvent(new Event('input', { bubbles: true }));
        this.inputTarget.dispatchEvent(new Event('change', { bubbles: true }));
    }
}
