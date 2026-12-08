/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['days', 'hours', 'minutes', 'seconds', 'units', 'done'];

    static values = {
        to: String,
    };

    connect() {
        this.#tick();
        this.timer = setInterval(() => this.#tick(), 1000);
    }

    disconnect() {
        clearInterval(this.timer);
    }

    #tick() {
        const left = Math.max(0, Math.floor((new Date(this.toValue) - Date.now()) / 1000));
        const parts = { days: Math.floor(left / 86400), hours: Math.floor((left % 86400) / 3600), minutes: Math.floor((left % 3600) / 60), seconds: left % 60 };

        for (const [unit, amount] of Object.entries(parts)) {
            this[`${unit}Target`].textContent = String(amount).padStart(2, '0');
        }

        if (left === 0) {
            clearInterval(this.timer);
            this.unitsTarget.hidden = true;
            this.doneTarget.hidden = false;
            this.dispatch('done');
        }
    }
}
