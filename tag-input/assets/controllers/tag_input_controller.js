/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['input', 'list', 'tag', 'template'];

    static values = {
        name: String,
    };

    focus(event) {
        if (event.target === this.listTarget) {
            this.inputTarget.focus();
        }
    }

    key(event) {
        if (event.key === 'Enter' || event.key === ',') {
            event.preventDefault();
            this.add();
            return;
        }

        const last = this.tagTargets.at(-1);
        if (event.key === 'Backspace' && this.inputTarget.value === '' && last) {
            event.preventDefault();
            if (last.hasAttribute('data-picked')) {
                last.remove();
                this.#changed();
            } else {
                last.setAttribute('data-picked', '');
            }
            return;
        }

        last?.removeAttribute('data-picked');
    }

    add() {
        const text = this.inputTarget.value.trim().replace(/,$/, '');
        const exists = this.tagTargets.some((tag) => tag.querySelector('[data-tag-text]').textContent.toLowerCase() === text.toLowerCase());
        this.inputTarget.value = '';
        if (!text || exists) {
            return;
        }

        const tag = this.templateTarget.content.firstElementChild.cloneNode(true);
        tag.querySelector('[data-tag-text]').textContent = text;
        tag.querySelector('button').setAttribute('aria-label', `Remove ${text}`);
        if (this.nameValue) {
            tag.append(Object.assign(document.createElement('input'), { type: 'hidden', name: `${this.nameValue}[]`, value: text }));
        }
        this.inputTarget.before(tag);
        tag.animate([{ opacity: 0, filter: 'blur(4px)' }, { opacity: 1, filter: 'blur(0)' }], 220);
        this.#changed();
    }

    remove({ currentTarget }) {
        currentTarget.closest('[data-tag-input-target="tag"]').remove();
        this.inputTarget.focus();
        this.#changed();
    }

    #changed() {
        this.dispatch('change', { detail: { tags: this.tagTargets.map((tag) => tag.querySelector('[data-tag-text]').textContent) } });
    }
}
