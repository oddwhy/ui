/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['tab', 'pill', 'panels'];

    static values = {
        active: String,
    };

    connect() {
        this.observer = new ResizeObserver(() => this.#place(false));
        this.observer.observe(this.element);
        this.#show(false);
    }

    disconnect() {
        this.observer.disconnect();
    }

    select({ currentTarget }) {
        this.activeValue = currentTarget.dataset.value;
        this.#show(true);
        this.dispatch('change', { detail: { value: this.activeValue } });
    }

    keys(event) {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
        if (!step) {
            return;
        }

        event.preventDefault();
        const tabs = this.tabTargets;
        const next = tabs[(tabs.indexOf(event.currentTarget) + step + tabs.length) % tabs.length];
        next.focus();
        next.click();
    }

    #show(animate) {
        this.tabTargets.forEach((tab) => {
            const selected = tab.dataset.value === this.activeValue;
            tab.setAttribute('aria-selected', String(selected));
            tab.tabIndex = selected ? 0 : -1;
        });
        for (const panel of this.panelsTarget.querySelectorAll(':scope > [data-tab]')) {
            panel.setAttribute('role', 'tabpanel');
            panel.hidden = panel.dataset.tab !== this.activeValue;
            if (animate && !panel.hidden) {
                panel.animate([{ opacity: 0, translate: '0 6px' }, { opacity: 1, translate: '0 0' }], 240);
            }
        }
        this.#place(animate);
    }

    #place(animate) {
        const tab = this.tabTargets.find((t) => t.dataset.value === this.activeValue);
        if (tab) {
            this.pillTarget.style.transition = animate ? '' : 'none';
            // Vertical tabs stand in a column, and in a row on a phone: the pill follows the tab in both directions.
            this.pillTarget.style.translate = `${tab.offsetLeft}px ${tab.offsetTop}px`;
            this.pillTarget.style.width = `${tab.offsetWidth}px`;
            this.pillTarget.style.height = `${tab.offsetHeight}px`;
        }
    }
}
