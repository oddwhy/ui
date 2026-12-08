import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['trigger', 'content'];

    toggle() {
        this.contentTarget.hidden ? this.open() : this.close();
    }

    open() {
        this.contentTarget.hidden = false;
        this.triggerTarget.setAttribute('aria-expanded', 'true');
        this.contentTarget.querySelector('[autofocus], input, button')?.focus();
        this.dispatch('opened');
    }

    close() {
        if (this.contentTarget.hidden) {
            return;
        }

        const hadFocus = this.contentTarget.contains(document.activeElement);
        this.contentTarget.hidden = true;
        this.triggerTarget.setAttribute('aria-expanded', 'false');
        if (hadFocus) {
            this.triggerTarget.focus();
        }
    }

    closeOutside(event) {
        const next = event.type === 'focusout' ? event.relatedTarget : event.target;
        if (next && !this.element.contains(next)) {
            this.close();
        }
    }
}
