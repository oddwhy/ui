/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['area', 'menu', 'item'];

    open(event) {
        event.preventDefault();
        this.#show(event.clientX, event.clientY);
    }

    openFromKeys(event) {
        if (event.key === 'ContextMenu' || (event.shiftKey && event.key === 'F10')) {
            event.preventDefault();
            const rect = this.areaTarget.getBoundingClientRect();
            this.#show(rect.left + 16, rect.top + 16);
        }
    }

    swallow(event) {
        event.preventDefault();
    }

    navigate(event) {
        const items = this.itemTargets.filter((item) => !item.disabled);
        const index = items.indexOf(document.activeElement);
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            items[(index + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
        }
    }

    select({ params: { value } }) {
        this.menuTarget.hidePopover();
        this.areaTarget.focus();
        this.dispatch('select', { detail: { value } });
    }

    #show(x, y) {
        const menu = this.menuTarget;
        menu.matches(':popover-open') && menu.hidePopover();
        menu.showPopover();
        menu.style.left = `${Math.max(8, Math.min(x, innerWidth - menu.offsetWidth - 8))}px`;
        menu.style.top = `${Math.max(8, Math.min(y, innerHeight - menu.offsetHeight - 8))}px`;
        this.itemTargets.find((item) => !item.disabled)?.focus();
    }
}
