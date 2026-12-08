/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Change `data-text-morph-text-value` and the letters that differ fade into place.
 */
export default class extends Controller {
    static values = {
        text: String,
        cycle: Array,
        interval: { type: Number, default: 2200 },
    };

    connect() {
        if (this.cycleValue.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            let index = 0;
            this.timer = setInterval(() => (this.textValue = this.cycleValue[index++ % this.cycleValue.length]), this.intervalValue);
        }
    }

    disconnect() {
        clearInterval(this.timer);
    }

    textValueChanged(next, previous) {
        if (!previous || previous === next) {
            return;
        }

        const before = [...previous];
        this.element.replaceChildren(
            ...[...next].map((letter, index) => {
                const span = Object.assign(document.createElement('span'), { textContent: letter, className: 'inline-block whitespace-pre' });
                if (before[index] !== letter) {
                    span.animate([{ opacity: 0, translate: '0 0.35em', filter: 'blur(4px)' }, { opacity: 1, translate: '0 0', filter: 'blur(0)' }], { duration: 320, delay: index * 16, fill: 'backwards' });
                }
                return span;
            }),
        );
    }
}
