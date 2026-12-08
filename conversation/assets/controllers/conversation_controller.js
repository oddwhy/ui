/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Keeps the transcript on the latest message while it grows, and lets go when the user scrolls up.
 */
export default class extends Controller {
    static targets = ['viewport'];

    connect() {
        this.pinned = true;
        this.element.dataset.pinned = '';
        this.mutations = new MutationObserver(() => this.#follow());
        this.mutations.observe(this.viewportTarget, { childList: true, subtree: true, characterData: true });
        this.#follow();
    }

    disconnect() {
        this.mutations.disconnect();
    }

    track() {
        const { scrollHeight, scrollTop, clientHeight } = this.viewportTarget;
        this.pinned = scrollHeight - scrollTop - clientHeight < 24;
        this.element.toggleAttribute('data-pinned', this.pinned);
    }

    scrollToBottom() {
        this.pinned = true;
        this.element.dataset.pinned = '';
        const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
        this.viewportTarget.scrollTo({ top: this.viewportTarget.scrollHeight, behavior });
    }

    #follow() {
        if (this.pinned) {
            this.viewportTarget.scrollTop = this.viewportTarget.scrollHeight;
        }
    }
}
