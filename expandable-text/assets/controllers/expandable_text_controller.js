/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['text', 'button'];

    static values = {
        more: String,
        less: String,
    };

    connect() {
        // No button when the whole text already fits.
        this.observer = new ResizeObserver(() => {
            if (this.buttonTarget.getAttribute('aria-expanded') === 'false') {
                this.buttonTarget.hidden = this.textTarget.scrollHeight <= this.textTarget.clientHeight + 1;
            }
        });
        this.observer.observe(this.textTarget);
    }

    disconnect() {
        this.observer.disconnect();
    }

    toggle() {
        const expanded = this.buttonTarget.getAttribute('aria-expanded') !== 'true';
        this.buttonTarget.setAttribute('aria-expanded', String(expanded));
        this.buttonTarget.textContent = expanded ? this.lessValue : this.moreValue;
        this.textTarget.classList.toggle('line-clamp-(--lines)', !expanded);
    }
}
