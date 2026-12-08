/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['dialog', 'search', 'group', 'command', 'empty'];

    open(event) {
        event.preventDefault();
        if (this.dialogTarget.open) {
            this.dialogTarget.close();
            return;
        }

        this.dialogTarget.showModal();
        this.searchTarget.value = '';
        this.filter();
        this.searchTarget.focus();
    }

    backdrop(event) {
        if (event.target === this.dialogTarget) {
            this.dialogTarget.close();
        }
    }

    filter() {
        const query = this.searchTarget.value.trim().toLowerCase();

        this.commandTargets.forEach((c) => (c.hidden = !c.textContent.toLowerCase().includes(query)));
        this.groupTargets.forEach((g) => (g.hidden = !g.querySelector('[role="option"]:not([hidden])')));
        this.emptyTarget.hidden = this.#visible().length > 0;
        this.#activate(this.#visible()[0]);
    }

    keys(event) {
        const visible = this.#visible();
        const index = visible.indexOf(this.active);

        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            this.#activate(visible[(index + (event.key === 'ArrowDown' ? 1 : -1) + visible.length) % visible.length]);
        } else if (event.key === 'Enter') {
            event.preventDefault();
            this.active?.click();
        }
    }

    hover({ currentTarget }) {
        this.#activate(currentTarget);
    }

    run({ currentTarget }) {
        this.dialogTarget.close();
        const { id, url } = currentTarget.dataset;
        const event = this.dispatch('run', { detail: { id }, cancelable: true });
        if (url && !event.defaultPrevented) {
            location.assign(url);
        }
    }

    #visible() {
        return this.commandTargets.filter((c) => !c.hidden);
    }

    #activate(command) {
        this.commandTargets.forEach((c) => c.toggleAttribute('data-active', c === command));
        this.active = command;
        command?.scrollIntoView({ block: 'nearest' });
    }
}
