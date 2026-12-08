/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['address', 'device', 'screen', 'frame', 'open'];

    navigate(event) {
        event.preventDefault();

        const url = this.addressTarget.value.trim();
        if (!/^(https?:\/\/|\/)/i.test(url)) {
            return;
        }

        this.frameTarget.src = url;
        this.openTarget.href = url;
        this.dispatch('navigate', { detail: { url } });
    }

    reload() {
        // Assigning the same URL again reloads the frame, even across origins.
        this.frameTarget.src = this.frameTarget.getAttribute('src');
    }

    resize({ currentTarget, params: { width } }) {
        this.screenTarget.style.width = width;
        this.deviceTargets.forEach((button) => button.setAttribute('aria-pressed', String(button === currentTarget)));
    }
}
