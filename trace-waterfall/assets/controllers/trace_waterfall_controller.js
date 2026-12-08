/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Collapses the branches of the trace.
 */
export default class extends Controller {
    static targets = ['row'];

    toggle(event) {
        const row = event.currentTarget.closest('[role="treeitem"]');
        row.setAttribute('aria-expanded', String(row.getAttribute('aria-expanded') !== 'true'));

        const collapsed = new Set(this.rowTargets.filter((r) => r.getAttribute('aria-expanded') === 'false').map((r) => r.dataset.id));
        this.rowTargets.forEach((r) => (r.hidden = r.dataset.ancestors.split(' ').some((id) => collapsed.has(id))));
    }
}
