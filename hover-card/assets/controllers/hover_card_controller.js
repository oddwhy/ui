/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

// One card is open at a time. While one is open, or just after it closes, the next one opens almost at once.
const SKIP_WINDOW = 300;
const INTENT = 80;
let current = null;
let closedAt = -Infinity;

/**
 * Opens on hover or keyboard focus. On touch screens, a tap toggles the card.
 */
export default class extends Controller {
    static targets = ['card'];

    static values = {
        openDelay: { type: Number, default: 500 },
        closeDelay: { type: Number, default: 140 },
    };

    disconnect() {
        this.close();
    }

    enter(event) {
        if (event.pointerType === 'touch') {
            return;
        }

        clearTimeout(this.timeout);
        const warm = current !== null || performance.now() - closedAt < SKIP_WINDOW;
        this.timeout = setTimeout(() => this.open(), warm ? INTENT : this.openDelayValue);
    }

    leave(event) {
        if (event.pointerType === 'touch') {
            return;
        }

        clearTimeout(this.timeout);
        this.timeout = setTimeout(() => this.close(), this.closeDelayValue);
    }

    focus(event) {
        if (event.target.matches(':focus-visible')) {
            this.open();
        }
    }

    blur(event) {
        if (!this.element.contains(event.relatedTarget)) {
            this.close();
        }
    }

    click(event) {
        const open = this.cardTarget.matches(':popover-open');
        if (event.pointerType === 'touch' && open) {
            this.close();
        } else if (!open) {
            this.open();
        }
    }

    open() {
        clearTimeout(this.timeout);
        if (this.cardTarget.matches(':popover-open')) {
            return;
        }

        current?.close();
        current = this;
        this.cardTarget.showPopover();
        this.#place();
    }

    close() {
        clearTimeout(this.timeout);
        if (this.hasCardTarget && this.cardTarget.matches(':popover-open')) {
            this.cardTarget.hidePopover();
            closedAt = performance.now();
        }
        if (current === this) {
            current = null;
        }
    }

    #place() {
        const gap = 8;
        const margin = 12;
        const card = this.cardTarget;
        const anchor = this.element.firstElementChild.getBoundingClientRect();
        const { offsetWidth: width, offsetHeight: height } = card;
        const { side, align } = card.dataset;

        const fitsBelow = anchor.bottom + gap + height <= innerHeight - margin;
        const fitsAbove = anchor.top - gap - height >= margin;
        const above = side === 'top' ? fitsAbove || !fitsBelow : !fitsBelow && fitsAbove;

        let x = align === 'end' ? anchor.right - width : align === 'center' ? anchor.left + (anchor.width - width) / 2 : anchor.left;
        x = Math.max(margin, Math.min(x, innerWidth - width - margin));

        Object.assign(card.style, { left: `${x}px`, top: `${above ? anchor.top - gap - height : anchor.bottom + gap}px` });
    }
}
