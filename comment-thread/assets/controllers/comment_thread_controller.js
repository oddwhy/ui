/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['parent', 'context', 'body'];

    reply({ params: { id, author } }) {
        this.parentTarget.value = id;
        this.contextTarget.firstElementChild.textContent = `Replying to ${author}`;
        this.contextTarget.hidden = false;
        this.bodyTarget.focus();
    }

    cancel() {
        this.parentTarget.value = '';
        this.contextTarget.hidden = true;
        this.bodyTarget.focus();
    }
}
