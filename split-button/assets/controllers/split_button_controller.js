/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['trigger', 'menu'];

    connect() {
        this.triggerTarget.popoverTargetElement = this.menuTarget;
    }

    toggled(event) {
        const open = event.newState === 'open';
        this.triggerTarget.setAttribute('aria-expanded', String(open));
        if (!open) {
            return;
        }

        const anchor = this.element.getBoundingClientRect();
        const menu = this.menuTarget;
        const below = anchor.bottom + 6 + menu.offsetHeight <= innerHeight;
        menu.style.left = `${Math.max(8, anchor.right - menu.offsetWidth)}px`;
        menu.style.top = `${below ? anchor.bottom + 6 : anchor.top - 6 - menu.offsetHeight}px`;
        menu.querySelector('button:not(:disabled)')?.focus();
    }

    main() {
        this.dispatch('main');
    }

    select({ params: { value } }) {
        this.menuTarget.hidePopover();
        this.dispatch('select', { detail: { value } });
    }
}
