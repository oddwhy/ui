/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['input', 'output', 'area', 'track', 'fill', 'start', 'end'];

    update() {
        const input = this.inputTarget;
        this.fillTarget.style.width = `${((input.value - input.min) / (input.max - input.min || 1)) * 100}%`;
        this.outputTarget.textContent = input.value;
    }

    grab() {
        const stop = new AbortController();
        this.trackTarget.style.height = '14px';

        addEventListener('pointermove', (event) => this.#stretch(event), { signal: stop.signal });
        addEventListener(
            'pointerup',
            () => {
                stop.abort();
                this.trackTarget.style.height = '';
                this.trackTarget.style.scale = '';
                this.startTarget.style.translate = '';
                this.endTarget.style.translate = '';
            },
            { signal: stop.signal },
        );
    }

    #stretch(event) {
        const rect = this.areaTarget.getBoundingClientRect();
        const past = event.clientX < rect.left ? event.clientX - rect.left : Math.max(0, event.clientX - rect.right);
        // The further the pointer goes, the harder the track resists.
        const pull = Math.sign(past) * 24 * (1 - Math.exp(-Math.abs(past) / 60));

        this.trackTarget.style.transformOrigin = past < 0 ? 'right' : 'left';
        this.trackTarget.style.scale = `${1 + Math.abs(pull) / rect.width} 1`;
        this.startTarget.style.translate = `${Math.min(0, pull)}px 0`;
        this.endTarget.style.translate = `${Math.max(0, pull)}px 0`;
    }
}
