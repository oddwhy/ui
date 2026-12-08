/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Strokes are thinner when the pointer moves fast, or follow the pressure of a pen.
 */
export default class extends Controller {
    static targets = ['canvas', 'input'];

    connect() {
        this.strokes = [];
        this.color = '#17181c';
        this.observer = new ResizeObserver(() => this.#resize());
        this.observer.observe(this.canvasTarget);
    }

    disconnect() {
        this.observer.disconnect();
    }

    start(event) {
        this.canvasTarget.setPointerCapture(event.pointerId);
        this.stroke = { color: this.color, points: [this.#point(event)] };
        this.strokes.push(this.stroke);
        this.#redraw();
    }

    draw(event) {
        if (this.stroke) {
            this.stroke.points.push(this.#point(event));
            this.#redraw();
        }
    }

    end() {
        if (this.stroke) {
            this.stroke = null;
            this.#publish();
        }
    }

    ink({ currentTarget, params: { color } }) {
        this.color = color;
        currentTarget.parentElement.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === currentTarget)));
    }

    undo() {
        this.strokes.pop();
        this.#redraw();
        this.#publish();
    }

    clear() {
        this.strokes = [];
        this.#redraw();
        this.#publish();
    }

    #point(event) {
        const rect = this.canvasTarget.getBoundingClientRect();
        const pressure = event.pointerType === 'pen' ? event.pressure : null;
        return { x: event.clientX - rect.left, y: event.clientY - rect.top, t: event.timeStamp, pressure };
    }

    #resize() {
        const canvas = this.canvasTarget;
        canvas.width = canvas.clientWidth * devicePixelRatio;
        canvas.height = canvas.clientHeight * devicePixelRatio;
        this.#redraw();
    }

    #redraw() {
        const context = this.canvasTarget.getContext('2d');
        context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
        context.clearRect(0, 0, this.canvasTarget.width, this.canvasTarget.height);
        context.lineCap = 'round';
        context.lineJoin = 'round';

        for (const { color, points } of this.strokes) {
            context.strokeStyle = color;
            let width = 2.4;
            for (let i = 0; i < points.length; i++) {
                const point = points[i];
                const previous = points[i - 1] ?? point;
                const speed = Math.hypot(point.x - previous.x, point.y - previous.y) / Math.max(1, point.t - previous.t);
                width += ((point.pressure ? 1 + point.pressure * 3 : Math.max(1.2, 3.4 - speed * 1.4)) - width) * 0.3;
                context.lineWidth = width;
                context.beginPath();
                context.moveTo(previous.x, previous.y);
                context.lineTo(point.x, point.y);
                context.stroke();
            }
        }
    }

    #publish() {
        if (this.hasInputTarget) {
            this.inputTarget.value = this.strokes.length ? this.canvasTarget.toDataURL('image/png') : '';
        }
        this.dispatch('change', { detail: { empty: this.strokes.length === 0 } });
    }
}
