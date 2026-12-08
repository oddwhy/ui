/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['log', 'form'];

    connect() {
        this.observer = new MutationObserver(() => this.#follow());
        this.observer.observe(this.logTarget, { childList: true, subtree: true });
        this.#follow();
    }

    disconnect() {
        this.observer.disconnect();
    }

    send(event) {
        if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
            event.preventDefault();
            this.formTarget.requestSubmit();
        }
    }

    #follow() {
        this.logTarget.scrollTop = this.logTarget.scrollHeight;
    }
}
