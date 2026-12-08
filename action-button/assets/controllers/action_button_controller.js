/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * With a `url`, posts to it. Without one, dispatches `action-button:run` and waits for
 * the promise given to `event.detail.waitUntil()`.
 */
export default class extends Controller {
    static values = {
        url: String,
        token: String,
        reset: { type: Number, default: 2400 },
    };

    async run() {
        if (this.element.dataset.state === 'pending') {
            return;
        }

        clearTimeout(this.timeout);
        this.element.dataset.state = 'pending';

        try {
            if (this.urlValue) {
                const body = new FormData();
                if (this.tokenValue) {
                    body.set('_token', this.tokenValue);
                }
                const response = await fetch(this.urlValue, { method: 'POST', body });
                if (!response.ok) {
                    throw new Error(response.statusText);
                }
            } else {
                let work = null;
                this.dispatch('run', { detail: { waitUntil: (promise) => (work = promise) } });
                await (work ?? new Promise((resolve) => setTimeout(resolve, 900)));
            }
            this.element.dataset.state = 'success';
        } catch {
            this.element.dataset.state = 'failure';
        }

        this.timeout = setTimeout(() => (this.element.dataset.state = 'idle'), this.resetValue);
    }

    disconnect() {
        clearTimeout(this.timeout);
    }
}
