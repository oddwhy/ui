/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['panel'];

    open() {
        this.panelTarget.style.translate = '';
        this.panelTarget.showModal();
    }

    close() {
        this.panelTarget.style.translate = '';
        this.panelTarget.close();
    }

    backdrop(event) {
        if (event.target === this.panelTarget) {
            this.close();
        }
    }

    grab(event) {
        if (event.target.closest('button')) {
            return;
        }

        const panel = this.panelTarget;
        const handle = event.currentTarget;
        const stop = new AbortController();
        const origin = event.clientY;
        let distance = 0;
        handle.setPointerCapture(event.pointerId);
        panel.style.transition = 'none';

        handle.addEventListener(
            'pointermove',
            (move) => {
                distance = move.clientY - origin;
                // Pulling up past the top resists.
                panel.style.translate = `0 ${distance > 0 ? distance : distance / 6}px`;
            },
            { signal: stop.signal },
        );
        handle.addEventListener(
            'pointerup',
            () => {
                stop.abort();
                panel.style.transition = '';
                distance > panel.offsetHeight / 3 ? this.close() : (panel.style.translate = '');
            },
            { signal: stop.signal },
        );
    }
}
