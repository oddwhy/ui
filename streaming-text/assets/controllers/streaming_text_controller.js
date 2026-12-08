/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Appends text without jitter: each chunk fades in, what is already shown stays still.
 * Feed it with `append(chunk)`, or with an event: `data-action="agent:token->streaming-text#push"`.
 */
export default class extends Controller {
    static targets = ['text'];

    static values = {
        reveal: Boolean,
        interval: { type: Number, default: 40 },
    };

    connect() {
        if (!this.revealValue || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        const words = this.textTarget.textContent.match(/\s*\S+\s*/g) ?? [];
        this.textTarget.textContent = '';
        this.element.dataset.streaming = '';
        this.timer = setInterval(() => {
            if (words.length) {
                this.append(words.shift());
            } else {
                this.finish();
            }
        }, this.intervalValue);
    }

    disconnect() {
        clearInterval(this.timer);
    }

    push({ detail: { chunk } }) {
        this.element.dataset.streaming = '';
        this.append(chunk);
    }

    append(chunk) {
        const span = document.createElement('span');
        span.textContent = chunk;
        this.textTarget.append(span);

        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            span.animate([{ opacity: 0, filter: 'blur(3px)' }, { opacity: 1, filter: 'blur(0)' }], 350);
        }
    }

    finish() {
        clearInterval(this.timer);
        delete this.element.dataset.streaming;
        this.dispatch('done');
    }
}
