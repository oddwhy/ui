/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Records the decision. Inside a form, the form is submitted and the server renders the result.
 * Without a form, the card turns into a receipt and dispatches `confirmation:decide`.
 */
export default class extends Controller {
    approve() {
        this.#decide('approved');
    }

    deny() {
        this.#decide('denied');
    }

    #decide(decision) {
        this.dispatch('decide', { detail: { decision } });

        if (this.element.tagName !== 'FORM') {
            this.element.dataset.decision = decision;
        }
    }
}
