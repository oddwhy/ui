/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['input', 'value', 'currency', 'limit'];

    static values = {
        locale: { type: String, default: 'en-US' },
        min: Number,
        max: Number,
    };

    connect() {
        this.amount = this.#parse(this.inputTarget.value);
        this.commit();
    }

    edit() {
        this.inputTarget.value = this.amount ?? '';
        this.inputTarget.select();
    }

    sync() {
        this.amount = this.#parse(this.inputTarget.value);
        this.#publish();
    }

    commit() {
        let amount = this.amount;
        this.limitTarget.textContent = '';
        if (amount !== null && this.hasMinValue && amount < this.minValue) {
            amount = this.minValue;
            this.limitTarget.textContent = `The minimum is ${this.#format(amount)}.`;
        }
        if (amount !== null && this.hasMaxValue && amount > this.maxValue) {
            amount = this.maxValue;
            this.limitTarget.textContent = `The maximum is ${this.#format(amount)}.`;
        }

        this.amount = amount;
        if (document.activeElement !== this.inputTarget) {
            this.inputTarget.value = amount === null ? '' : this.#format(amount);
        }
        this.#publish();
    }

    add({ params: { amount } }) {
        this.amount = (this.amount ?? 0) + amount;
        this.commit();
    }

    keys(event) {
        if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
            event.preventDefault();
            this.amount = (this.amount ?? 0) + (event.key === 'ArrowUp' ? 1 : -1) * (event.shiftKey ? 10 : 1);
            this.inputTarget.value = this.amount;
            this.#publish();
        }
    }

    #parse(text) {
        const clean = text.replace(/[^\d.,-]/g, '').replace(/,(?=\d{3}\b)/g, '').replace(',', '.');
        const number = Number.parseFloat(clean);
        return Number.isFinite(number) ? number : null;
    }

    #format(amount) {
        const digits = new Intl.NumberFormat(this.localeValue, { style: 'currency', currency: this.currencyTarget.value }).resolvedOptions().maximumFractionDigits;
        return new Intl.NumberFormat(this.localeValue, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(amount);
    }

    #publish() {
        if (this.hasValueTarget) {
            this.valueTarget.value = this.amount ?? '';
        }
        this.dispatch('change', { detail: { amount: this.amount, currency: this.currencyTarget.value } });
    }
}
