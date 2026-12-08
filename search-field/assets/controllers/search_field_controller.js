/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['input', 'clear'];

    refresh() {
        const empty = this.inputTarget.value === '';
        for (const name of ['invisible', 'scale-75', 'opacity-0']) {
            this.clearTarget.classList.toggle(name, empty);
        }
    }

    clear() {
        this.inputTarget.value = '';
        this.inputTarget.dispatchEvent(new Event('input', { bubbles: true }));
        this.inputTarget.focus();
    }
}
