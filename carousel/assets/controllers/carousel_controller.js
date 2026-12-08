/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['track', 'dots', 'previous', 'next'];

    connect() {
        this.index = 0;
        this.dotsTarget.replaceChildren(
            ...[...this.trackTarget.children].map((_, index) => {
                const dot = Object.assign(document.createElement('button'), { type: 'button' });
                dot.setAttribute('aria-label', `Slide ${index + 1}`);
                dot.className = 'h-2 w-2 rounded-full bg-input transition-[width,background-color] duration-300 aria-[current=true]:w-6 aria-[current=true]:bg-foreground';
                dot.addEventListener('click', () => this.#go(index));
                return dot;
            }),
        );
        this.sync();
    }

    previous() {
        this.#go(this.index - 1);
    }

    next() {
        this.#go(this.index + 1);
    }

    sync() {
        const track = this.trackTarget;
        const width = track.firstElementChild?.offsetWidth ?? 1;
        this.index = Math.round(track.scrollLeft / (width + 12));

        [...this.dotsTarget.children].forEach((dot, i) => dot.setAttribute('aria-current', String(i === this.index)));
        this.previousTarget.disabled = this.index <= 0;
        this.nextTarget.disabled = this.index >= track.children.length - 1;
    }

    #go(index) {
        const slide = this.trackTarget.children[Math.max(0, Math.min(index, this.trackTarget.children.length - 1))];
        this.trackTarget.scrollTo({ left: slide.offsetLeft - this.trackTarget.offsetLeft });
    }
}
