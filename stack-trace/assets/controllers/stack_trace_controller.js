/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['internal', 'label'];

    toggle({ currentTarget }) {
        const expanded = currentTarget.getAttribute('aria-expanded') !== 'true';

        currentTarget.setAttribute('aria-expanded', String(expanded));
        this.internalTargets.forEach((frame) => (frame.hidden = !expanded));
        this.labelTarget.textContent = expanded ? 'Hide library frames' : this.labelTarget.dataset.closed;
    }
}
