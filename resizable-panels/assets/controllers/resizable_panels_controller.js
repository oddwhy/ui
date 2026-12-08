/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Puts a handle between two panels. Drag it, or focus it and press the arrow keys.
 */
export default class extends Controller {
    static targets = ['panel'];

    connect() {
        this.element.querySelectorAll(':scope > [data-handle]').forEach((handle) => handle.remove());
        this.panelTargets.slice(1).forEach((panel, index) => {
            const handle = document.createElement('div');
            handle.dataset.handle = '';
            handle.tabIndex = 0;
            handle.setAttribute('role', 'separator');
            handle.setAttribute('aria-orientation', 'vertical');
            handle.setAttribute('aria-label', 'Resize');
            handle.className = 'group/handle relative w-px shrink-0 cursor-col-resize touch-none bg-border outline-none after:absolute after:inset-y-0 after:-inset-x-2 hover:bg-foreground/40 focus-visible:bg-foreground';
            handle.addEventListener('pointerdown', (event) => this.#drag(event, index));
            handle.addEventListener('keydown', (event) => {
                const step = { ArrowLeft: -3, ArrowRight: 3 }[event.key];
                if (step) {
                    event.preventDefault();
                    this.#resize(index, this.#shares()[index] + step);
                }
            });
            panel.before(handle);
        });
    }

    #shares() {
        const total = this.panelTargets.reduce((sum, panel) => sum + panel.offsetWidth, 0);
        return this.panelTargets.map((panel) => (panel.offsetWidth / total) * 100);
    }

    #drag(event, index) {
        const handle = event.currentTarget;
        const stop = new AbortController();
        const origin = event.clientX;
        const start = this.#shares()[index];
        handle.setPointerCapture(event.pointerId);

        handle.addEventListener('pointermove', (move) => this.#resize(index, start + ((move.clientX - origin) / this.element.clientWidth) * 100), { signal: stop.signal });
        handle.addEventListener('pointerup', () => stop.abort(), { signal: stop.signal });
    }

    #resize(index, wanted) {
        const shares = this.#shares();
        const pair = shares[index] + shares[index + 1];
        const min = Number(this.panelTargets[index].dataset.min);
        const nextMin = Number(this.panelTargets[index + 1].dataset.min);

        shares[index] = Math.min(pair - nextMin, Math.max(min, wanted));
        shares[index + 1] = pair - shares[index];
        this.panelTargets.forEach((panel, i) => (panel.style.flex = `${shares[i]} 1 0`));
        this.dispatch('change', { detail: { sizes: shares } });
    }
}
