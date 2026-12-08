/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['field', 'list', 'option', 'encoded'];

    connect() {
        this.chosen = new Map();
        this.#encode();
    }

    search() {
        const before = this.fieldTarget.value.slice(0, this.fieldTarget.selectionStart);
        const match = before.match(/(?:^|\s)([@#])([\p{L}\d._-]*)$/u);
        this.#encode();

        if (!match) {
            this.listTarget.hidden = true;
            return;
        }

        const [, kind, query] = match;
        this.range = { start: before.length - query.length - 1, end: before.length };
        this.optionTargets.forEach((option) => (option.hidden = option.dataset.kind !== kind || !option.dataset.name.toLowerCase().includes(query.toLowerCase())));
        const visible = this.optionTargets.filter((option) => !option.hidden);
        this.listTarget.hidden = visible.length === 0;
        this.#activate(visible[0]);
    }

    keys(event) {
        if (this.listTarget.hidden) {
            return;
        }

        const visible = this.optionTargets.filter((option) => !option.hidden);
        const index = visible.indexOf(this.active);

        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            this.#activate(visible[(index + (event.key === 'ArrowDown' ? 1 : -1) + visible.length) % visible.length]);
        } else if (event.key === 'Enter' || event.key === 'Tab') {
            event.preventDefault();
            this.#insert(this.active);
        } else if (event.key === 'Escape') {
            this.listTarget.hidden = true;
        }
    }

    choose(event) {
        event.preventDefault();
        this.#insert(event.currentTarget);
    }

    blur(event) {
        if (!this.element.contains(event.relatedTarget)) {
            this.listTarget.hidden = true;
        }
    }

    #insert(option) {
        const { kind, id, name } = option.dataset;
        const field = this.fieldTarget;

        this.chosen.set(`${kind}${name}`, `<${kind}${id}>`);
        field.setRangeText(`${kind}${name} `, this.range.start, this.range.end, 'end');
        this.listTarget.hidden = true;
        field.focus();
        this.#encode();
        field.dispatchEvent(new Event('change', { bubbles: true }));
    }

    #activate(option) {
        this.optionTargets.forEach((o) => o.toggleAttribute('data-active', o === option));
        this.active = option;
    }

    #encode() {
        if (!this.hasEncodedTarget) {
            return;
        }

        let text = this.fieldTarget.value;
        for (const [label, code] of this.chosen ?? []) {
            text = text.replaceAll(label, code);
        }
        this.encodedTarget.value = text;
    }
}
