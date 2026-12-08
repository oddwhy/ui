/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Opens folders, selects files (dispatches `file-tree:select`) and walks the tree with the arrow keys.
 */
export default class extends Controller {
    static targets = ['item'];

    toggle({ currentTarget }) {
        const node = currentTarget.parentElement;
        this.#setOpen(node, node.getAttribute('aria-expanded') !== 'true');
    }

    select({ currentTarget, params: { path } }) {
        this.element.querySelectorAll('[aria-selected]').forEach((node) => node.setAttribute('aria-selected', 'false'));
        currentTarget.parentElement.setAttribute('aria-selected', 'true');
        this.dispatch('select', { detail: { path } });
    }

    navigate(event) {
        const visible = this.itemTargets.filter((item) => !item.closest('[hidden]'));
        const index = visible.indexOf(event.currentTarget);
        const node = event.currentTarget.parentElement;

        if (event.key === 'ArrowDown') {
            visible[index + 1]?.focus();
        } else if (event.key === 'ArrowUp') {
            visible[index - 1]?.focus();
        } else if (event.key === 'ArrowRight' && node.hasAttribute('aria-expanded')) {
            this.#setOpen(node, true);
        } else if (event.key === 'ArrowLeft' && node.hasAttribute('aria-expanded')) {
            this.#setOpen(node, false);
        } else {
            return;
        }
        event.preventDefault();
    }

    #setOpen(node, open) {
        node.setAttribute('aria-expanded', String(open));
        node.querySelector(':scope > [role="group"]').hidden = !open;
    }
}
