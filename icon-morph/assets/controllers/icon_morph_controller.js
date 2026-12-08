/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['stroke'];

    toggle() {
        const pressed = this.element.getAttribute('aria-pressed') !== 'true';

        this.element.setAttribute('aria-pressed', String(pressed));
        for (const stroke of this.strokeTargets) {
            const d = pressed ? stroke.dataset.to : stroke.dataset.from;
            stroke.setAttribute('d', d);
            stroke.style.d = `path('${d}')`;
        }
        this.dispatch('change', { detail: { pressed } });
    }
}
