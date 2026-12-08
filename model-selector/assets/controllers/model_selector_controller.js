/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Searches and picks a model. The hidden input receives the id and fires `change`.
 */
export default class extends Controller {
    static targets = ['input', 'label', 'search', 'group', 'option', 'empty'];

    filter() {
        const query = this.searchTarget.value.trim().toLowerCase();

        this.optionTargets.forEach((option) => (option.hidden = !option.dataset.keywords.includes(query)));
        this.groupTargets.forEach((group) => (group.hidden = !group.querySelector('button:not([hidden])')));
        this.emptyTarget.hidden = this.optionTargets.some((option) => !option.hidden);
    }

    selectFirst(event) {
        event.preventDefault();
        this.optionTargets.find((option) => !option.hidden)?.click();
    }

    select({ currentTarget, params: { id, name } }) {
        this.optionTargets.forEach((option) => option.setAttribute('aria-pressed', String(option === currentTarget)));
        this.labelTarget.textContent = name;

        if (this.hasInputTarget) {
            this.inputTarget.value = id;
            this.inputTarget.dispatchEvent(new Event('change', { bubbles: true }));
        }

        this.application.getControllerForElementAndIdentifier(this.element, 'popover')?.close();
        this.dispatch('select', { detail: { id } });
    }
}
