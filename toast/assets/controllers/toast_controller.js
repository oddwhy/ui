/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static values = {
        duration: { type: Number, default: 4500 },
    };

    connect() {
        this.resume();
    }

    disconnect() {
        this.pause();
    }

    pause() {
        clearTimeout(this.timeout);
    }

    resume() {
        this.pause();
        if (this.durationValue > 0) {
            this.timeout = setTimeout(() => this.dismiss(), this.durationValue);
        }
    }

    dismiss() {
        this.pause();
        const leave = this.element.animate([{ opacity: 1 }, { opacity: 0, translate: '0 8px' }], { duration: 160, fill: 'forwards' });
        leave.finished.then(() => this.element.remove());
        this.dispatch('dismiss');
    }
}
