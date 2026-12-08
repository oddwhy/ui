/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['button'];

    select({ currentTarget, params: { id } }) {
        let pressed;
        if (currentTarget.hasAttribute('aria-pressed')) {
            pressed = currentTarget.getAttribute('aria-pressed') !== 'true';
            currentTarget.setAttribute('aria-pressed', String(pressed));
        }
        this.dispatch('select', { detail: { id, pressed } });
    }

    move(event) {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
        const buttons = this.buttonTargets.filter((b) => !b.disabled);
        const index = buttons.indexOf(document.activeElement);
        if (!step || index < 0) {
            return;
        }

        event.preventDefault();
        const next = buttons[(index + step + buttons.length) % buttons.length];
        buttons.forEach((b) => (b.tabIndex = b === next ? 0 : -1));
        next.focus();
    }
}
