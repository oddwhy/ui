/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Reorders with Alt + arrows, removes with Delete. Dispatches `queue:change` with the ids in order.
 */
export default class extends Controller {
    static targets = ['list', 'count'];

    navigate(event) {
        const item = event.currentTarget;

        if (event.altKey && event.key === 'ArrowUp') {
            item.previousElementSibling?.before(item);
        } else if (event.altKey && event.key === 'ArrowDown') {
            item.nextElementSibling?.after(item);
        } else if (event.key === 'Delete' || event.key === 'Backspace') {
            item.remove();
        } else {
            return;
        }

        event.preventDefault();
        if (item.isConnected) {
            item.focus();
        }
        this.#update();
    }

    remove(event) {
        event.currentTarget.closest('li').remove();
        this.#update();
    }

    #update() {
        const items = [...this.listTarget.children];
        items.forEach((item, index) => (item.querySelector('[data-position]').textContent = index + 1));
        this.countTarget.textContent = items.length;
        this.element.hidden = items.length === 0;
        this.dispatch('change', { detail: { ids: items.map((item) => item.dataset.id) } });
    }
}
