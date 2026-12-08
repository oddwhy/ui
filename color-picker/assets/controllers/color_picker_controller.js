/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

const toHsv = (hex) => {
    const [r, g, b] = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255);
    const max = Math.max(r, g, b);
    const delta = max - Math.min(r, g, b);
    const sector = delta === 0 ? 0 : max === r ? ((g - b) / delta + 6) % 6 : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
    return { h: sector * 60, s: max === 0 ? 0 : delta / max, v: max };
};

const toHex = ({ h, s, v }) => {
    const channel = (n) => {
        const k = (n + h / 60) % 6;
        return Math.round(255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1)))).toString(16).padStart(2, '0');
    };
    return `#${channel(5)}${channel(3)}${channel(1)}`.toUpperCase();
};

export default class extends Controller {
    static targets = ['input', 'trigger', 'preview', 'code', 'panel', 'area', 'thumb', 'hue', 'hex'];

    static values = {
        color: String,
    };

    connect() {
        this.triggerTarget.popoverTargetElement = this.panelTarget;
        this.hsv = toHsv(/^#[0-9a-f]{6}$/i.test(this.colorValue) ? this.colorValue : '#2F6BFF');
        this.#paint(false);
    }

    toggled(event) {
        this.triggerTarget.setAttribute('aria-expanded', String(event.newState === 'open'));
        if (event.newState === 'open') {
            const rect = this.triggerTarget.getBoundingClientRect();
            const panel = this.panelTarget;
            const below = rect.bottom + 8 + panel.offsetHeight <= innerHeight;
            panel.style.left = `${Math.max(8, Math.min(rect.left, innerWidth - panel.offsetWidth - 8))}px`;
            panel.style.top = `${below ? rect.bottom + 8 : Math.max(8, rect.top - 8 - panel.offsetHeight)}px`;
            this.#paint(false);
        }
    }

    start(event) {
        this.areaTarget.setPointerCapture(event.pointerId);
        this.dragging = true;
        this.drag(event);
        this.areaTarget.addEventListener('pointerup', () => (this.dragging = false), { once: true });
    }

    drag(event) {
        if (!this.dragging) {
            return;
        }

        const rect = this.areaTarget.getBoundingClientRect();
        this.hsv.s = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
        this.hsv.v = 1 - Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
        this.#paint(true);
    }

    keys(event) {
        const moves = { ArrowLeft: ['s', -0.02], ArrowRight: ['s', 0.02], ArrowUp: ['v', 0.02], ArrowDown: ['v', -0.02] };
        if (event.key in moves) {
            event.preventDefault();
            const [channel, delta] = moves[event.key];
            this.hsv[channel] = Math.min(1, Math.max(0, this.hsv[channel] + delta));
            this.#paint(true);
        }
    }

    turn() {
        this.hsv.h = Number(this.hueTarget.value);
        this.#paint(true);
    }

    type() {
        const hex = `#${this.hexTarget.value.replace('#', '')}`;
        if (/^#[0-9a-f]{6}$/i.test(hex)) {
            this.hsv = toHsv(hex);
        }
        this.#paint(true);
    }

    swatch({ params: { hex } }) {
        this.hsv = toHsv(hex);
        this.#paint(true);
    }

    #paint(notify) {
        const hex = toHex(this.hsv);

        this.areaTarget.style.background = `hsl(${this.hsv.h} 100% 50%)`;
        this.areaTarget.setAttribute('aria-valuetext', hex);
        this.thumbTarget.style.left = `${this.hsv.s * 100}%`;
        this.thumbTarget.style.top = `${(1 - this.hsv.v) * 100}%`;
        this.hueTarget.value = Math.round(this.hsv.h);
        this.hexTarget.value = hex;
        this.previewTarget.style.background = hex;
        this.codeTarget.textContent = hex;

        if (this.hasInputTarget) {
            this.inputTarget.value = hex;
        }
        if (notify) {
            this.dispatch('change', { detail: { value: hex } });
        }
    }
}
