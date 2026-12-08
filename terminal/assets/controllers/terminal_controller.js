/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Follows the newest line while the output grows.
 */
export default class extends Controller {
    static targets = ['body'];

    connect() {
        this.observer = new MutationObserver(() => this.#follow());
        this.observer.observe(this.bodyTarget, { childList: true, subtree: true });
        this.#follow();
    }

    disconnect() {
        this.observer.disconnect();
    }

    #follow() {
        this.bodyTarget.scrollTop = this.bodyTarget.scrollHeight;
    }
}
