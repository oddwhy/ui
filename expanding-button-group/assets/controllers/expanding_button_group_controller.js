/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['button'];

    expand({ currentTarget }) {
        this.buttonTargets.forEach((b) => b.toggleAttribute('data-expanded', b === currentTarget));
    }

    select({ currentTarget, params: { id } }) {
        this.expand({ currentTarget });
        const text = currentTarget.querySelector('[data-text]');
        text.textContent = currentTarget.dataset.done;
        setTimeout(() => (text.textContent = currentTarget.dataset.label), 1400);
        this.dispatch('select', { detail: { id } });
    }
}
