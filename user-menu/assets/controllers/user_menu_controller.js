/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Toggles the `dark` class of the page and dispatches `user-menu:status`.
 */
export default class extends Controller {
    static targets = ['trigger', 'panel', 'theme', 'dot'];

    connect() {
        this.triggerTarget.popoverTargetElement = this.panelTarget;
    }

    toggled(event) {
        const open = event.newState === 'open';
        this.triggerTarget.setAttribute('aria-expanded', String(open));
        if (!open) {
            return;
        }

        this.themeTarget.setAttribute('aria-checked', String(document.documentElement.classList.contains('dark')));
        const anchor = this.triggerTarget.getBoundingClientRect();
        const panel = this.panelTarget;
        const below = anchor.bottom + 8 + panel.offsetHeight <= innerHeight;
        panel.style.left = `${Math.max(8, Math.min(anchor.right - panel.offsetWidth, innerWidth - panel.offsetWidth - 8))}px`;
        panel.style.top = `${below ? anchor.bottom + 8 : Math.max(8, anchor.top - 8 - panel.offsetHeight)}px`;
    }

    theme() {
        const dark = document.documentElement.classList.toggle('dark');
        this.themeTarget.setAttribute('aria-checked', String(dark));
        localStorage.setItem('user-theme', dark ? 'dark' : 'light');
    }

    availability({ currentTarget, params: { status } }) {
        currentTarget.parentElement.querySelectorAll('[role="radio"]').forEach((b) => b.setAttribute('aria-checked', String(b === currentTarget)));
        this.dotTarget.classList.remove('bg-success', 'bg-destructive', 'bg-warning');
        this.dotTarget.classList.add(currentTarget.dataset.dot);
        this.dispatch('status', { detail: { status } });
    }
}
