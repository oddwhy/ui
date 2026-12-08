/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

// Shared by every tooltip: just after one closes, the next one opens without waiting.
const SKIP_WINDOW = 300;
let closedAt = -Infinity;

export default class extends Controller {
    static targets = ['bubble'];

    static values = {
        side: { type: String, default: 'top' },
        delay: { type: Number, default: 250 },
    };

    disconnect() {
        clearTimeout(this.timeout);
    }

    enter(event) {
        if (event.pointerType === 'touch') {
            return;
        }

        clearTimeout(this.timeout);
        this.timeout = setTimeout(() => this.open(), performance.now() - closedAt < SKIP_WINDOW ? 0 : this.delayValue);
    }

    focus(event) {
        if (event.target.matches(':focus-visible')) {
            this.open();
        }
    }

    open() {
        const bubble = this.bubbleTarget;
        bubble.id ||= `tooltip-${Math.random().toString(36).slice(2, 8)}`;
        this.element.firstElementChild.setAttribute('aria-describedby', bubble.id);
        bubble.showPopover();
        this.#place();
    }

    close() {
        clearTimeout(this.timeout);
        if (this.bubbleTarget.matches(':popover-open')) {
            this.bubbleTarget.hidePopover();
            this.element.firstElementChild.removeAttribute('aria-describedby');
            closedAt = performance.now();
        }
    }

    #place() {
        const gap = 8;
        const margin = 12;
        const anchor = this.element.firstElementChild.getBoundingClientRect();
        const { offsetWidth: width, offsetHeight: height } = this.bubbleTarget;
        const room = {
            top: anchor.top - height - gap >= margin,
            bottom: anchor.bottom + height + gap <= innerHeight - margin,
            left: anchor.left - width - gap >= margin,
            right: anchor.right + width + gap <= innerWidth - margin,
        };
        const opposite = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };
        const side = room[this.sideValue] ? this.sideValue : opposite[this.sideValue];

        const vertical = side === 'top' || side === 'bottom';
        let x = vertical ? anchor.left + (anchor.width - width) / 2 : side === 'left' ? anchor.left - width - gap : anchor.right + gap;
        let y = vertical ? (side === 'top' ? anchor.top - height - gap : anchor.bottom + gap) : anchor.top + (anchor.height - height) / 2;
        x = Math.max(margin, Math.min(x, innerWidth - width - margin));
        y = Math.max(margin, Math.min(y, innerHeight - height - margin));

        Object.assign(this.bubbleTarget.style, { left: `${x}px`, top: `${y}px` });
    }
}
