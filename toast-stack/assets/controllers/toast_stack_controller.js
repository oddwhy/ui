/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * window.dispatchEvent(new CustomEvent('toast', { detail: { title: 'Saved', type: 'success' } }))
 */
export default class extends Controller {
    static targets = ['list', 'template'];

    static values = {
        duration: { type: Number, default: 5000 },
        limit: { type: Number, default: 4 },
    };

    add({ detail: { title, description = '', type = 'success', duration = this.durationValue } }) {
        const template = this.templateTargets.find((t) => t.dataset.type === type) ?? this.templateTargets[0];
        const toast = template.content.firstElementChild.cloneNode(true);
        toast.querySelector('[data-title]').textContent = title;
        toast.querySelector('[data-description]').textContent = description;
        toast.setAttribute('role', type === 'error' ? 'alert' : 'status');
        this.listTarget.append(toast);
        toast.animate([{ opacity: 0, translate: '0 16px', scale: 0.96 }, { opacity: 1, translate: '0 0', scale: 1 }], 280);

        [...this.listTarget.children].slice(0, -this.limitValue).forEach((old) => old.remove());
        if (duration > 0) {
            setTimeout(() => this.#remove(toast), duration);
        }
    }

    dismiss({ currentTarget }) {
        this.#remove(currentTarget.closest('li'));
    }

    #remove(toast) {
        if (!toast.isConnected) {
            return;
        }
        toast.animate([{ opacity: 1 }, { opacity: 0, translate: '24px 0' }], { duration: 160, fill: 'forwards' }).finished.then(() => toast.remove());
    }
}
