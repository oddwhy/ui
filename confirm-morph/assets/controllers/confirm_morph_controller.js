/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['trigger', 'cancel'];

    ask() {
        this.element.dataset.state = 'asking';
        // The safe choice gets the focus.
        this.cancelTarget.focus();
    }

    cancel() {
        this.element.dataset.state = 'idle';
        this.triggerTarget.focus();
    }

    confirm() {
        this.dispatch('confirm');
        if (this.element.tagName !== 'FORM') {
            this.element.dataset.state = 'idle';
        }
    }
}
