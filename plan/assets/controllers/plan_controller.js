/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Folds long plans, counts down before running and records the decision (`plan:decide`).
 */
export default class extends Controller {
    static targets = ['extra', 'toggleLabel', 'countdown', 'seconds', 'approve', 'reject'];

    static values = {
        autoRun: Number,
    };

    connect() {
        if (!this.autoRunValue || this.element.dataset.state !== 'pending') {
            return;
        }

        let left = this.autoRunValue;
        this.timer = setInterval(() => {
            this.secondsTarget.textContent = --left;
            if (left <= 0) {
                this.cancelAutoRun();
                this.approveTarget.click();
            }
        }, 1000);
    }

    disconnect() {
        clearInterval(this.timer);
    }

    cancelAutoRun() {
        clearInterval(this.timer);
        if (this.hasCountdownTarget) {
            this.countdownTarget.hidden = true;
        }
    }

    toggle({ currentTarget }) {
        const expanded = currentTarget.getAttribute('aria-expanded') !== 'true';

        currentTarget.setAttribute('aria-expanded', String(expanded));
        this.extraTargets.forEach((step) => (step.hidden = !expanded));
        this.toggleLabelTarget.textContent = expanded ? 'Show less' : this.toggleLabelTarget.dataset.more;
    }

    approve() {
        this.#decide('approved');
    }

    reject() {
        this.#decide('rejected');
    }

    approveFromKeyboard(event) {
        this.#press(event, this.approveTarget);
    }

    rejectFromKeyboard(event) {
        this.#press(event, this.rejectTarget);
    }

    #press(event, button) {
        if (this.element.dataset.state === 'pending') {
            event.preventDefault();
            button.click();
        }
    }

    #decide(decision) {
        this.cancelAutoRun();
        this.dispatch('decide', { detail: { decision } });

        if (this.element.tagName !== 'FORM') {
            this.element.dataset.state = decision;
        }
    }
}
