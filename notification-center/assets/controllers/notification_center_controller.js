/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Dispatches `notification-center:read` with the ids: mark them as read on the server there.
 */
export default class extends Controller {
    static targets = ['trigger', 'panel', 'count', 'item'];

    connect() {
        this.triggerTarget.popoverTargetElement = this.panelTarget;
    }

    toggled(event) {
        const open = event.newState === 'open';
        this.triggerTarget.setAttribute('aria-expanded', String(open));
        if (open) {
            const anchor = this.triggerTarget.getBoundingClientRect();
            const panel = this.panelTarget;
            panel.style.left = `${Math.max(8, Math.min(anchor.right - panel.offsetWidth, innerWidth - panel.offsetWidth - 8))}px`;
            panel.style.top = `${anchor.bottom + 8}px`;
        }
    }

    read({ currentTarget }) {
        this.#mark([currentTarget.closest('li')]);
    }

    readAll() {
        this.#mark(this.itemTargets);
    }

    #mark(items) {
        const ids = items.filter((item) => item.hasAttribute('data-unread')).map((item) => item.dataset.id);
        items.forEach((item) => item.removeAttribute('data-unread'));

        const unread = this.itemTargets.filter((item) => item.hasAttribute('data-unread')).length;
        this.countTarget.textContent = unread;
        this.countTarget.hidden = unread === 0;
        if (ids.length) {
            this.dispatch('read', { detail: { ids } });
        }
    }
}
