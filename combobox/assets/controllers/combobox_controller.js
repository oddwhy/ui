/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['input', 'value', 'list', 'option', 'empty'];

    open() {
        if (!this.listTarget.hidden) {
            return;
        }

        this.listTarget.hidden = false;
        this.inputTarget.setAttribute('aria-expanded', 'true');
        this.optionTargets.forEach((o) => (o.hidden = false));
        this.emptyTarget.hidden = true;
        this.inputTarget.select();
        this.#activate(this.optionTargets.find((o) => o.getAttribute('aria-selected') === 'true') ?? this.#visible()[0]);
    }

    close() {
        this.listTarget.hidden = true;
        this.inputTarget.setAttribute('aria-expanded', 'false');

        const selected = this.optionTargets.find((o) => o.getAttribute('aria-selected') === 'true');
        this.inputTarget.value = selected ? selected.textContent.trim() : '';
    }

    blur(event) {
        if (!this.element.contains(event.relatedTarget)) {
            this.close();
        }
    }

    filter() {
        this.listTarget.hidden = false;
        const query = this.inputTarget.value.trim().toLowerCase();

        this.optionTargets.forEach((o) => (o.hidden = !o.dataset.keywords.includes(query)));
        this.emptyTarget.hidden = this.#visible().length > 0;
        this.#activate(this.#visible()[0]);
    }

    keys(event) {
        const visible = this.#visible();
        const index = visible.indexOf(this.active);

        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            this.open();
            const step = event.key === 'ArrowDown' ? 1 : -1;
            this.#activate(visible[(index + step + visible.length) % visible.length]);
        } else if (event.key === 'Enter' && !this.listTarget.hidden && this.active) {
            event.preventDefault();
            this.active.click();
        } else if (event.key === 'Escape') {
            this.close();
        }
    }

    choose({ currentTarget }) {
        this.optionTargets.forEach((o) => o.setAttribute('aria-selected', String(o === currentTarget)));
        if (this.hasValueTarget) {
            this.valueTarget.value = currentTarget.dataset.value;
            this.valueTarget.dispatchEvent(new Event('change', { bubbles: true }));
        }
        this.close();
        this.dispatch('change', { detail: { value: currentTarget.dataset.value } });
    }

    #visible() {
        return this.optionTargets.filter((o) => !o.hidden && !o.disabled);
    }

    #activate(option) {
        this.optionTargets.forEach((o) => o.toggleAttribute('data-active', o === option));
        this.active = option;
        option?.scrollIntoView({ block: 'nearest' });
    }
}
