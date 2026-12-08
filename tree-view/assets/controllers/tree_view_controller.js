/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['item'];

    select({ currentTarget, params: { id } }) {
        const node = currentTarget.parentElement;
        if (node.hasAttribute('aria-expanded')) {
            this.#setOpen(node, node.getAttribute('aria-expanded') !== 'true');
        }
        this.element.querySelectorAll('[aria-selected]').forEach((n) => n.setAttribute('aria-selected', 'false'));
        node.setAttribute('aria-selected', 'true');
        this.dispatch('select', { detail: { id } });
    }

    navigate(event) {
        const visible = this.itemTargets.filter((item) => !item.closest('[hidden]'));
        const index = visible.indexOf(event.currentTarget);
        const node = event.currentTarget.parentElement;
        const folder = node.hasAttribute('aria-expanded');

        if (event.key === 'ArrowDown') {
            visible[index + 1]?.focus();
        } else if (event.key === 'ArrowUp') {
            visible[index - 1]?.focus();
        } else if (event.key === 'ArrowRight' && folder) {
            this.#setOpen(node, true);
        } else if (event.key === 'ArrowLeft' && folder && node.getAttribute('aria-expanded') === 'true') {
            this.#setOpen(node, false);
        } else if (event.key === 'ArrowLeft') {
            node.parentElement.closest('[role="treeitem"]')?.querySelector('button').focus();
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
