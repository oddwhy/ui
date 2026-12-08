/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['row'];

    toggle({ currentTarget }) {
        const row = currentTarget.closest('tr');
        row.setAttribute('aria-expanded', String(row.getAttribute('aria-expanded') !== 'true'));

        const open = new Set(this.rowTargets.filter((r) => r.getAttribute('aria-expanded') === 'true').map((r) => r.dataset.id));
        this.rowTargets.forEach((r) => (r.hidden = r.dataset.ancestors.split(' ').filter(Boolean).some((id) => !open.has(id))));
    }
}
