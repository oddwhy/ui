/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Moves to the next state on click and dispatches `action-swap:change`. Prevent it to stay.
 */
export default class extends Controller {
    static targets = ['state'];

    static values = {
        current: String,
    };

    next() {
        const index = this.stateTargets.findIndex((s) => s.dataset.id === this.currentValue);
        const value = this.stateTargets[(index + 1) % this.stateTargets.length].dataset.id;

        if (!this.dispatch('change', { detail: { value }, cancelable: true }).defaultPrevented) {
            this.currentValue = value;
        }
    }

    currentValueChanged() {
        this.stateTargets.forEach((s) => s.toggleAttribute('data-hidden', s.dataset.id !== this.currentValue));
    }
}
