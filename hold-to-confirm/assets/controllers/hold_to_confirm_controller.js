/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Runs an action only after the button stayed pressed. Dispatches `hold-to-confirm:confirm`.
 */
export default class extends Controller {
    static values = {
        duration: { type: Number, default: 900 },
        submit: Boolean,
    };

    start(event) {
        if (event.type === 'keydown' && ![' ', 'Enter'].includes(event.key)) {
            return;
        }
        if (event.type === 'pointerdown' && event.button !== 0) {
            return;
        }
        event.preventDefault();
        if (this.timeout) {
            return;
        }

        this.element.dataset.holding = '';
        this.timeout = setTimeout(() => this.confirm(), this.durationValue);
    }

    cancel() {
        clearTimeout(this.timeout);
        this.timeout = null;
        delete this.element.dataset.holding;
    }

    prevent(event) {
        event.preventDefault();
    }

    confirm() {
        this.cancel();

        const event = this.dispatch('confirm', { cancelable: true });
        if (this.submitValue && !event.defaultPrevented) {
            const form = this.element.form;
            if (form) {
                // The button is a plain button, so its name and value are added by hand.
                if (this.element.name) {
                    const input = Object.assign(document.createElement('input'), {
                        type: 'hidden',
                        name: this.element.name,
                        value: this.element.value,
                    });
                    form.append(input);
                }
                form.requestSubmit();
            }
        }
    }

    disconnect() {
        this.cancel();
    }
}
