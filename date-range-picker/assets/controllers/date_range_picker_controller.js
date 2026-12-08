/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

const iso = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const parse = (text) => (text ? new Date(`${text}T00:00:00`) : null);

/**
 * First click sets the start, second click the end. Dispatches `date-range-picker:change`.
 */
export default class extends Controller {
    static targets = ['trigger', 'label', 'panel', 'title', 'grid', 'start', 'end'];

    static values = {
        locale: { type: String, default: 'en-US' },
        placeholder: String,
    };

    connect() {
        this.triggerTarget.popoverTargetElement = this.panelTarget;
        this.month = parse(this.endTarget.value) ?? new Date();
        this.anchor = null;
        this.#label();
        this.#render();
    }

    toggled(event) {
        const open = event.newState === 'open';
        this.triggerTarget.setAttribute('aria-expanded', String(open));
        if (!open) {
            this.anchor = null;
            return;
        }

        this.#render();
        const rect = this.triggerTarget.getBoundingClientRect();
        const panel = this.panelTarget;
        const below = rect.bottom + 8 + panel.offsetHeight <= innerHeight;
        panel.style.left = `${Math.max(8, Math.min(rect.left, innerWidth - panel.offsetWidth - 8))}px`;
        panel.style.top = `${below ? rect.bottom + 8 : Math.max(8, rect.top - 8 - panel.offsetHeight)}px`;
    }

    previous() {
        this.month = new Date(this.month.getFullYear(), this.month.getMonth() - 1, 1);
        this.#render();
    }

    next() {
        this.month = new Date(this.month.getFullYear(), this.month.getMonth() + 1, 1);
        this.#render();
    }

    preset({ params: { range } }) {
        const today = new Date();
        const start = range === 'month' ? new Date(today.getFullYear(), today.getMonth(), 1) : new Date(today.getFullYear(), today.getMonth(), today.getDate() - Number(range));
        this.month = today;
        this.#commit(iso(start), iso(today));
    }

    #pick(value) {
        if (!this.anchor) {
            this.anchor = value;
            this.#paint(value, value);
            return;
        }

        const [start, end] = [this.anchor, value].sort();
        this.anchor = null;
        this.#commit(start, end);
    }

    #commit(start, end) {
        this.startTarget.value = start;
        this.endTarget.value = end;
        this.endTarget.dispatchEvent(new Event('change', { bubbles: true }));
        this.#label();
        this.#render();
        this.dispatch('change', { detail: { start, end } });
        this.panelTarget.matches(':popover-open') && this.panelTarget.hidePopover();
    }

    #label() {
        const start = parse(this.startTarget.value);
        const end = parse(this.endTarget.value);
        const format = new Intl.DateTimeFormat(this.localeValue, { month: 'short', day: 'numeric', year: 'numeric' });
        this.labelTarget.textContent = start && end ? format.formatRange(start, end) : this.placeholderValue;
    }

    #paint(start, end) {
        for (const day of this.gridTarget.children) {
            const value = day.dataset.date;
            if (!value) {
                continue;
            }
            const edge = value === start || value === end;
            day.setAttribute('aria-pressed', String(edge));
            day.toggleAttribute('data-between', !edge && value > start && value < end);
        }
    }

    #render() {
        const year = this.month.getFullYear();
        const month = this.month.getMonth();
        const offset = (new Date(year, month, 1).getDay() + 6) % 7;
        const days = new Date(year, month + 1, 0).getDate();

        this.titleTarget.textContent = new Intl.DateTimeFormat(this.localeValue, { month: 'long', year: 'numeric' }).format(this.month);
        this.gridTarget.replaceChildren(
            ...[...Array(offset)].map(() => document.createElement('span')),
            ...[...Array(days)].map((_, i) => {
                const value = iso(new Date(year, month, i + 1));
                const button = Object.assign(document.createElement('button'), { type: 'button', textContent: i + 1 });
                button.dataset.date = value;
                button.className = 'grid h-9 place-items-center text-sm tabular-nums rounded-full hover:bg-muted aria-pressed:bg-foreground aria-pressed:text-background data-[between]:rounded-none data-[between]:bg-muted';
                button.addEventListener('click', () => this.#pick(value));
                button.addEventListener('pointerenter', () => this.anchor && this.#paint(...[this.anchor, value].sort()));
                return button;
            }),
        );
        this.#paint(this.startTarget.value, this.endTarget.value);
    }
}
