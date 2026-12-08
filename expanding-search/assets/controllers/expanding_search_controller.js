/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['shell', 'trigger', 'input', 'results', 'item', 'empty'];

    static values = {
        width: { type: Number, default: 320 },
    };

    open() {
        this.shellTarget.dataset.open = '';
        this.shellTarget.style.width = `${this.widthValue}px`;
        this.triggerTarget.setAttribute('aria-expanded', 'true');
        this.inputTarget.tabIndex = 0;
        this.inputTarget.focus();
        this.filter();
    }

    close() {
        delete this.shellTarget.dataset.open;
        this.shellTarget.style.width = '';
        this.triggerTarget.setAttribute('aria-expanded', 'false');
        this.inputTarget.tabIndex = -1;
        this.inputTarget.value = '';
        this.resultsTarget.hidden = true;
    }

    blur(event) {
        if (!this.element.contains(event.relatedTarget) && !this.inputTarget.value) {
            this.close();
        }
    }

    filter() {
        const query = this.inputTarget.value.trim().toLowerCase();
        this.itemTargets.forEach((item) => (item.hidden = !item.dataset.keywords.includes(query)));
        this.emptyTarget.hidden = this.itemTargets.some((item) => !item.hidden);
        this.resultsTarget.hidden = false;
    }

    keys(event) {
        if (event.key === 'Escape') {
            this.close();
            this.triggerTarget.focus();
        } else if (event.key === 'Enter') {
            event.preventDefault();
            this.itemTargets.find((item) => !item.hidden)?.querySelector('a').click();
        }
    }

    choose({ params: { id } }) {
        this.dispatch('select', { detail: { id } });
        this.close();
    }
}
