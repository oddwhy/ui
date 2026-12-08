/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['box', 'value'];

    static values = {
        submit: Boolean,
    };

    type({ target }) {
        const digits = target.value.replace(/\D/g, '');
        if (digits.length > 1) {
            this.#fill(digits, this.boxTargets.indexOf(target));
            return;
        }

        target.value = digits;
        if (digits) {
            this.boxTargets[this.boxTargets.indexOf(target) + 1]?.focus();
        }
        this.#publish();
    }

    keys(event) {
        const index = this.boxTargets.indexOf(event.target);
        if (event.key === 'Backspace' && !event.target.value) {
            event.preventDefault();
            const previous = this.boxTargets[index - 1];
            if (previous) {
                previous.value = '';
                previous.focus();
                this.#publish();
            }
        } else if (event.key === 'ArrowLeft') {
            this.boxTargets[index - 1]?.focus();
        } else if (event.key === 'ArrowRight') {
            this.boxTargets[index + 1]?.focus();
        }
    }

    paste(event) {
        event.preventDefault();
        this.#fill(event.clipboardData.getData('text').replace(/\D/g, ''), 0);
    }

    #fill(digits, from) {
        this.boxTargets.slice(from).forEach((box, i) => (box.value = digits[i] ?? box.value));
        this.boxTargets[Math.min(from + digits.length, this.boxTargets.length - 1)].focus();
        this.#publish();
    }

    #publish() {
        const code = this.boxTargets.map((box) => box.value).join('');
        this.valueTarget.value = code;

        if (code.length === this.boxTargets.length) {
            this.dispatch('complete', { detail: { code } });
            if (this.submitValue) {
                this.element.closest('form')?.requestSubmit();
            }
        }
    }
}
