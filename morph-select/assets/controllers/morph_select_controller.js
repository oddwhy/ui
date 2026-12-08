/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['input', 'trigger', 'label', 'panel', 'search', 'group', 'option'];

    connect() {
        this.triggerTarget.popoverTargetElement = this.panelTarget;
    }

    toggled(event) {
        const open = event.newState === 'open';
        this.triggerTarget.setAttribute('aria-expanded', String(open));
        if (!open) {
            return;
        }

        const anchor = this.triggerTarget.getBoundingClientRect();
        const panel = this.panelTarget;
        panel.style.left = `${Math.max(8, Math.min(anchor.left, innerWidth - panel.offsetWidth - 8))}px`;
        panel.style.top = `${Math.max(8, Math.min(anchor.top, innerHeight - panel.offsetHeight - 8))}px`;
        this.searchTarget.value = '';
        this.filter();
        this.searchTarget.focus();
    }

    filter() {
        const query = this.searchTarget.value.trim().toLowerCase();
        this.optionTargets.forEach((o) => (o.hidden = !o.querySelector('[data-text]').textContent.toLowerCase().includes(query)));
        this.groupTargets.forEach((g) => (g.hidden = !g.querySelector('[role="option"]:not([hidden])')));
    }

    navigate(event) {
        const visible = this.optionTargets.filter((o) => !o.hidden);
        const index = visible.indexOf(document.activeElement);
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            visible[(index + (event.key === 'ArrowDown' ? 1 : -1) + visible.length) % visible.length]?.focus();
        } else if (event.key === 'Enter' && document.activeElement === this.searchTarget) {
            event.preventDefault();
            visible[0]?.click();
        }
    }

    choose({ currentTarget }) {
        this.optionTargets.forEach((o) => o.setAttribute('aria-selected', String(o === currentTarget)));
        this.labelTarget.textContent = currentTarget.querySelector('[data-text]').textContent;
        if (this.hasInputTarget) {
            this.inputTarget.value = currentTarget.dataset.value;
            this.inputTarget.dispatchEvent(new Event('change', { bubbles: true }));
        }
        this.panelTarget.hidePopover();
        this.dispatch('change', { detail: { value: currentTarget.dataset.value } });
    }
}
