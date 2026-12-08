/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['message', 'countdown'];

    static values = {
        key: String,
        interval: { type: Number, default: 6000 },
    };

    connect() {
        if (sessionStorage.getItem(`dismissed:${this.keyValue}`)) {
            this.element.hidden = true;
            return;
        }

        this.index = 0;
        this.tick();
        this.clock = setInterval(() => this.tick(), 1000);
        this.play();
    }

    disconnect() {
        clearInterval(this.clock);
        this.pause();
    }

    play() {
        this.pause();
        if (this.messageTargets.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            this.timer = setInterval(() => this.#show(this.index + 1), this.intervalValue);
        }
    }

    pause() {
        clearInterval(this.timer);
    }

    dismiss() {
        sessionStorage.setItem(`dismissed:${this.keyValue}`, '1');
        this.element.hidden = true;
        this.dispatch('dismiss');
    }

    tick() {
        for (const countdown of this.countdownTargets) {
            const left = Math.max(0, Math.floor((new Date(countdown.dataset.until) - Date.now()) / 1000));
            const days = Math.floor(left / 86400);
            const clock = [Math.floor((left % 86400) / 3600), Math.floor((left % 3600) / 60), left % 60].map((n) => String(n).padStart(2, '0')).join(':');
            countdown.textContent = days ? `${days}d ${clock}` : clock;
        }
    }

    #show(index) {
        this.index = index % this.messageTargets.length;
        this.messageTargets.forEach((message, i) => message.toggleAttribute('data-hidden', i !== this.index));
    }
}
