/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['min', 'max', 'bar', 'output'];

    static values = {
        prefix: String,
        suffix: String,
    };

    update(event) {
        let from = Number(this.minTarget.value);
        let to = Number(this.maxTarget.value);

        // The thumbs push each other instead of crossing.
        if (from > to) {
            if (event.target === this.minTarget) {
                to = from;
                this.maxTarget.value = to;
            } else {
                from = to;
                this.minTarget.value = from;
            }
        }

        this.barTargets.forEach((bar) => bar.toggleAttribute('data-in', Number(bar.dataset.from) >= from && Number(bar.dataset.from) < to));
        const text = (value) => `${this.prefixValue}${value}${this.suffixValue}`;
        this.outputTarget.textContent = `${text(from)} – ${text(to)}`;
        this.dispatch('change', { detail: { min: from, max: to } });
    }
}
