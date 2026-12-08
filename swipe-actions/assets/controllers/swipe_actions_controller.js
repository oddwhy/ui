/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['row', 'tray', 'toggle'];

    static values = {
        width: Number,
    };

    start(event) {
        if (event.target.closest('button, a')) {
            return;
        }

        const row = this.rowTarget;
        const stop = new AbortController();
        const origin = event.clientX - (this.opened ? -this.widthValue : 0);
        let offset = 0;
        row.setPointerCapture(event.pointerId);
        row.style.transition = 'none';

        row.addEventListener(
            'pointermove',
            (move) => {
                offset = Math.min(0, Math.max(-this.widthValue - 32, move.clientX - origin));
                row.style.translate = `${offset}px 0`;
            },
            { signal: stop.signal },
        );
        row.addEventListener(
            'pointerup',
            () => {
                stop.abort();
                row.style.transition = '';
                this.#set(offset < -this.widthValue / 2);
            },
            { signal: stop.signal },
        );
    }

    toggle() {
        this.#set(!this.opened);
        if (this.opened) {
            this.trayTarget.querySelector('button')?.focus();
        }
    }

    close() {
        this.#set(false);
    }

    select({ params: { id } }) {
        this.#set(false);
        this.dispatch('select', { detail: { id } });
    }

    #set(open) {
        this.opened = open;
        this.rowTarget.style.translate = open ? `${-this.widthValue}px 0` : '';
        this.trayTarget.inert = !open;
        this.toggleTarget.setAttribute('aria-expanded', String(open));
    }
}
