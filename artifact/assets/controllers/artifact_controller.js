/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['toggle'];

    toggle() {
        this.#setFullscreen(!this.element.hasAttribute('data-fullscreen'));
    }

    exit() {
        this.#setFullscreen(false);
    }

    close() {
        this.#setFullscreen(false);
        const event = this.dispatch('close', { cancelable: true });
        if (!event.defaultPrevented) {
            this.element.hidden = true;
        }
    }

    disconnect() {
        this.#setFullscreen(false);
    }

    #setFullscreen(fullscreen) {
        if (fullscreen === this.element.hasAttribute('data-fullscreen')) {
            return;
        }

        this.element.toggleAttribute('data-fullscreen', fullscreen);
        this.toggleTarget.setAttribute('aria-pressed', String(fullscreen));
        document.body.style.overflow = fullscreen ? 'hidden' : '';
    }
}
