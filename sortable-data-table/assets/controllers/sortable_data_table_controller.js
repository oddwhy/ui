/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Sorts the rows of the page. For paginated data, sort on the server instead.
 */
export default class extends Controller {
    static targets = ['header', 'body', 'all'];

    sort({ currentTarget }) {
        const header = currentTarget.closest('th');
        const index = header.cellIndex;
        const ascending = header.getAttribute('aria-sort') !== 'ascending';
        const collator = new Intl.Collator(undefined, { numeric: true });
        const value = (row) => row.cells[index].dataset.sort;

        this.headerTargets.forEach((h) => h.setAttribute('aria-sort', 'none'));
        header.setAttribute('aria-sort', ascending ? 'ascending' : 'descending');

        const rows = [...this.bodyTarget.rows].sort((a, b) => collator.compare(value(a), value(b)) * (ascending ? 1 : -1));
        this.bodyTarget.append(...rows);
    }

    toggleAll() {
        this.bodyTarget.querySelectorAll('input[type="checkbox"]').forEach((input) => (input.checked = this.allTarget.checked));
        this.selection();
    }

    selection() {
        const inputs = [...this.bodyTarget.querySelectorAll('input[type="checkbox"]')];
        const ids = inputs.filter((input) => input.checked).map((input) => input.value);

        if (this.hasAllTarget) {
            this.allTarget.checked = ids.length === inputs.length;
            this.allTarget.indeterminate = ids.length > 0 && ids.length < inputs.length;
        }
        this.dispatch('selection', { detail: { ids } });
    }
}
