/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['line', 'area', 'overview', 'brush', 'from', 'to', 'window'];

    static values = {
        values: Array,
        labels: Array,
    };

    connect() {
        this.overviewTarget.setAttribute('points', this.#points(this.valuesValue));
        this.update();
    }

    update(event) {
        let from = Number(this.fromTarget.value);
        let to = Number(this.toTarget.value);
        if (from >= to) {
            event?.target === this.fromTarget ? (from = to - 1) : (to = from + 1);
            this.fromTarget.value = from;
            this.toTarget.value = to;
        }

        const points = this.#points(this.valuesValue.slice(from, to + 1));
        const last = this.valuesValue.length - 1;

        this.lineTarget.setAttribute('points', points);
        this.areaTarget.setAttribute('points', `0,180 ${points} 600,180`);
        this.brushTarget.style.left = `${(from / last) * 100}%`;
        this.brushTarget.style.width = `${((to - from) / last) * 100}%`;
        this.windowTarget.textContent = this.labelsValue.length ? `${this.labelsValue[from]} – ${this.labelsValue[to]}` : `${to - from + 1} points`;
    }

    #points(values) {
        const low = Math.min(...values);
        const span = Math.max(...values) - low || 1;
        return values.map((value, i) => `${(i / (values.length - 1 || 1)) * 600},${170 - ((value - low) / span) * 160}`).join(' ');
    }
}
