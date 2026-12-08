/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Unfolds unchanged lines and records the review. Without a form, it dispatches `file-diff:decide`.
 */
export default class extends Controller {
    static targets = ['line', 'fold'];

    unfold({ params: { group } }) {
        this.lineTargets.filter((line) => line.dataset.group === String(group)).forEach((line) => (line.hidden = false));
        this.foldTargets.filter((fold) => fold.dataset.group === String(group)).forEach((fold) => fold.remove());
    }

    accept() {
        this.#decide('accepted');
    }

    reject() {
        this.#decide('rejected');
    }

    #decide(decision) {
        this.dispatch('decide', { detail: { decision } });

        if (this.element.tagName !== 'FORM') {
            this.element.dataset.decision = decision;
        }
    }
}
