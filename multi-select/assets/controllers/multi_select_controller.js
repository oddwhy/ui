/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['trigger', 'value', 'list'];

    static values = {
        max: { type: Number, default: 2 },
    };

    toggle() {
        const list = this.listTarget;
        if (list.matches(':popover-open')) {
            list.hidePopover();
            return;
        }

        const anchor = this.triggerTarget.getBoundingClientRect();
        list.style.width = `${anchor.width}px`;
        list.showPopover();
        const below = anchor.bottom + 8 + list.offsetHeight <= innerHeight;
        list.style.left = `${anchor.left}px`;
        list.style.top = `${below ? anchor.bottom + 8 : Math.max(8, anchor.top - 8 - list.offsetHeight)}px`;
        list.querySelector('input:not(:disabled)')?.focus();
    }

    toggled(event) {
        this.triggerTarget.setAttribute('aria-expanded', String(event.newState === 'open'));
    }

    render() {
        const chosen = [...this.listTarget.querySelectorAll('input:checked')];
        const chip = (text) => Object.assign(document.createElement('span'), { textContent: text, className: 'max-w-36 shrink-0 truncate rounded-full border border-border bg-muted px-2 py-1 text-xs' });
        const nodes = chosen.slice(0, this.maxValue).map((input) => chip(input.dataset.label));

        if (chosen.length > this.maxValue) {
            nodes.push(chip(`+${chosen.length - this.maxValue}`));
        }
        if (!chosen.length) {
            nodes.push(Object.assign(document.createElement('span'), { textContent: this.valueTarget.dataset.placeholder, className: 'truncate text-muted-foreground' }));
        }

        this.valueTarget.replaceChildren(...nodes);
        this.dispatch('change', { detail: { values: chosen.map((input) => input.value) } });
    }
}
