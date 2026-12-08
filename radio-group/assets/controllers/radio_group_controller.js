/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['option', 'highlight'];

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
        const option = this.optionTargets.find((o) => o.querySelector('input').checked);
        const highlight = this.highlightTarget;

        highlight.classList.toggle('hidden', !option);
        if (!option) {
            return;
        }

        highlight.style.transition = animate ? '' : 'none';
        highlight.style.translate = `0 ${option.offsetTop}px`;
        highlight.style.height = `${option.offsetHeight}px`;
    }
}
