/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Opens the trace while the model thinks, follows the new lines, then closes it
 * and shows the time spent. Change `data-reasoning-streaming-value` to end the stream.
 */
export default class extends Controller {
    static targets = ['duration', 'trace'];

    static values = {
        streaming: Boolean,
        closeDelay: { type: Number, default: 600 },
    };

    connect() {
        this.observer = new MutationObserver(() => this.follow());
        this.observer.observe(this.traceTarget, { childList: true, subtree: true, characterData: true });
        this.follow();
    }

    disconnect() {
        this.observer.disconnect();
        clearTimeout(this.timeout);
    }

    streamingValueChanged(streaming, wasStreaming) {
        this.element.dataset.streaming = String(streaming);

        if (streaming) {
            clearTimeout(this.timeout);
            this.startedAt = performance.now();
            this.element.setAttribute('data-collapsible-open-value', 'true');
        } else if (wasStreaming) {
            if (this.startedAt) {
                this.durationTarget.textContent = Math.max(1, Math.round((performance.now() - this.startedAt) / 1000));
            }
            this.timeout = setTimeout(() => this.element.setAttribute('data-collapsible-open-value', 'false'), this.closeDelayValue);
        }
    }

    follow() {
        if (this.streamingValue) {
            this.traceTarget.scrollTop = this.traceTarget.scrollHeight;
        }
    }
}
