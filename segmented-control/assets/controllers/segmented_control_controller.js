/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['item', 'pill'];

    connect() {
        this.observer = new ResizeObserver(() => this.#place(false));
        this.observer.observe(this.element);
    }

    disconnect() {
        this.observer.disconnect();
    }

    move() {
        this.#place(true);
    }

    #place(animate) {
        const item = this.itemTargets.find((i) => i.querySelector('input').checked);
        const pill = this.pillTarget;

        pill.classList.toggle('hidden', !item);
        if (!item) {
            return;
        }

        pill.style.transition = animate ? '' : 'none';
        pill.style.translate = `${item.offsetLeft}px 0`;
        pill.style.width = `${item.offsetWidth}px`;
        this.#reveal(item);
    }

    // Scrolls the row of segments only: scrollIntoView() would also scroll the page to the control.
    #reveal(item) {
        const row = item.parentElement;
        const hidden = item.offsetLeft + item.offsetWidth - row.scrollLeft - row.clientWidth;

        if (item.offsetLeft < row.scrollLeft) {
            row.scrollLeft = item.offsetLeft;
        } else if (hidden > 0) {
            row.scrollLeft += hidden;
        }
    }
}
