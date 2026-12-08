/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['card', 'pile'];

    connect() {
        this.order = [...this.cardTargets];
        this.#layout();
    }

    next() {
        this.order.push(this.order.shift());
        this.#layout();
    }

    start(event) {
        const card = event.currentTarget;
        if (card !== this.order[0]) {
            return;
        }

        const stop = new AbortController();
        const origin = event.clientX;
        let distance = 0;
        card.setPointerCapture(event.pointerId);
        card.style.transition = 'none';

        card.addEventListener(
            'pointermove',
            (move) => {
                distance = move.clientX - origin;
                card.style.translate = `${distance}px 0`;
                card.style.rotate = `${distance / 20}deg`;
            },
            { signal: stop.signal },
        );
        card.addEventListener(
            'pointerup',
            () => {
                stop.abort();
                card.style.transition = '';
                Math.abs(distance) > 80 ? this.next() : this.#layout();
            },
            { signal: stop.signal },
        );
    }

    #layout() {
        this.order.forEach((card, index) => {
            const depth = Math.min(index, 3);
            card.style.zIndex = this.order.length - index;
            card.style.translate = `0 ${depth * 10}px`;
            card.style.scale = 1 - depth * 0.04;
            card.style.rotate = '0deg';
            card.style.opacity = index > 3 ? 0 : 1;
            card.inert = index > 0;
        });
        this.dispatch('change', { detail: { top: this.cardTargets.indexOf(this.order[0]) } });
    }
}
