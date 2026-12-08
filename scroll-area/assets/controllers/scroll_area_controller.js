/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static values = {
        fade: { type: Number, default: 28 },
        horizontal: Boolean,
    };

    connect() {
        this.observer = new ResizeObserver(() => this.update());
        this.observer.observe(this.element);
        this.update();
    }

    disconnect() {
        this.observer.disconnect();
    }

    update() {
        const el = this.element;
        const horizontal = this.horizontalValue;
        const position = horizontal ? el.scrollLeft : el.scrollTop;
        const rest = (horizontal ? el.scrollWidth - el.clientWidth : el.scrollHeight - el.clientHeight) - position;
        const start = position > 1 ? this.fadeValue : 0;
        const end = rest > 1 ? this.fadeValue : 0;

        el.style.maskImage = `linear-gradient(${horizontal ? 'to right' : 'to bottom'}, transparent, black ${start}px, black calc(100% - ${end}px), transparent)`;
    }
}
