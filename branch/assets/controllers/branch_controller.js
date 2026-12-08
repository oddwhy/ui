/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['viewport', 'count', 'previous', 'next'];

    connect() {
        this.versions = [...this.viewportTarget.children];
        this.index = this.versions.length - 1;
        this.versions.forEach((version, i) => (version.hidden = i !== this.index));
        this.viewportTarget.classList.remove('[&>*:not(:last-child)]:hidden');
    }

    previous() {
        this.#show(this.index - 1);
    }

    next() {
        this.#show(this.index + 1);
    }

    #show(index) {
        const direction = index - this.index;
        this.index = Math.min(this.versions.length - 1, Math.max(0, index));
        this.versions.forEach((version, i) => (version.hidden = i !== this.index));

        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            this.versions[this.index].animate([{ opacity: 0, translate: `${10 * direction}px` }, { opacity: 1, translate: '0px' }], 250);
        }

        this.countTarget.textContent = `${this.index + 1} / ${this.versions.length}`;
        this.previousTarget.disabled = this.index === 0;
        this.nextTarget.disabled = this.index === this.versions.length - 1;
        this.dispatch('change', { detail: { index: this.index } });
    }
}
