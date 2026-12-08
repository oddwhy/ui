/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Dispatches `inline-edit:save` with the new value. Inside a form, the form is submitted.
 */
export default class extends Controller {
    static targets = ['display', 'text', 'input'];

    edit() {
        this.previous = this.inputTarget.value;
        this.element.removeAttribute('data-saved');
        this.displayTarget.hidden = true;
        this.inputTarget.hidden = false;
        this.inputTarget.focus();
        this.inputTarget.select();
    }

    keys(event) {
        if (event.key === 'Enter' && !(event.shiftKey && this.inputTarget.tagName === 'TEXTAREA')) {
            event.preventDefault();
            this.save();
        } else if (event.key === 'Escape') {
            this.inputTarget.value = this.previous;
            this.#close();
        }
    }

    save() {
        if (this.inputTarget.hidden) {
            return;
        }

        const value = this.inputTarget.value.trim();
        if (!value) {
            this.inputTarget.value = this.previous;
        }
        this.#close();

        if (value && value !== this.previous) {
            this.textTarget.textContent = value;
            this.element.setAttribute('data-saved', '');
            this.dispatch('save', { detail: { value } });
            if (this.element.tagName === 'FORM') {
                this.element.requestSubmit();
            }
        }
    }

    #close() {
        this.inputTarget.hidden = true;
        this.displayTarget.hidden = false;
        this.displayTarget.focus();
    }
}
