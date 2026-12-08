/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['star', 'word'];

    static values = {
        labels: Array,
        empty: String,
    };

    connect() {
        this.current = this.#checked();
    }

    preview({ currentTarget }) {
        this.#draw(this.starTargets.indexOf(currentTarget) + 1);
    }

    paint(event) {
        if (event.type === 'change') {
            this.current = this.#checked();
            event.target.nextElementSibling?.animate([{ scale: 1 }, { scale: 1.2 }, { scale: 1 }], 260);
            this.dispatch('change', { detail: { value: this.current } });
        }
        this.#draw(this.#checked());
    }

    // A click on the star that is already chosen removes the score.
    clear({ target }) {
        if (Number(target.value) === this.current) {
            target.checked = false;
            this.current = 0;
            this.#draw(0);
            target.dispatchEvent(new Event('change', { bubbles: true }));
        }
    }

    #checked() {
        return this.starTargets.findIndex((star) => star.querySelector('input').checked) + 1;
    }

    #draw(score) {
        this.starTargets.forEach((star, index) => {
            const icon = star.querySelector('svg');
            icon.classList.toggle('fill-warning', index < score);
            icon.classList.toggle('!text-warning', index < score);
        });
        this.wordTarget.textContent = score ? this.labelsValue[score - 1] ?? `${score} out of ${this.starTargets.length}` : this.emptyValue;
    }
}
