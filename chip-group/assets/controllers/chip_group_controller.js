/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['extra', 'more'];

    toggle() {
        const expanded = this.moreTarget.getAttribute('aria-expanded') !== 'true';

        this.moreTarget.setAttribute('aria-expanded', String(expanded));
        this.moreTarget.textContent = expanded ? 'Show less' : this.moreTarget.dataset.more;
        this.extraTargets.forEach((chip) => (chip.hidden = !expanded && !chip.querySelector('input').checked));
    }
}
