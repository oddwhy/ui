/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Dispatches `reorderable-list:change` with the ids in their new order.
 */
export default class extends Controller {
    static targets = ['item'];

    start(event) {
        this.dragged = event.currentTarget;
        this.dragged.dataset.dragging = '';
        event.dataTransfer.effectAllowed = 'move';
    }

    over(event) {
        const target = event.currentTarget;
        event.preventDefault();
        if (!this.dragged || target === this.dragged) {
            return;
        }

        const { top, height } = target.getBoundingClientRect();
        event.clientY > top + height / 2 ? target.after(this.dragged) : target.before(this.dragged);
    }

    end() {
        delete this.dragged?.dataset.dragging;
        this.dragged = null;
        this.#changed();
    }

    keys(event) {
        const item = event.currentTarget.closest('li');
        if (event.key === 'ArrowUp' && item.previousElementSibling) {
            item.previousElementSibling.before(item);
        } else if (event.key === 'ArrowDown' && item.nextElementSibling) {
            item.nextElementSibling.after(item);
        } else {
            return;
        }
        event.preventDefault();
        event.currentTarget.focus();
        this.#changed();
    }

    #changed() {
        this.dispatch('change', { detail: { ids: this.itemTargets.map((item) => item.dataset.id) } });
    }
}
