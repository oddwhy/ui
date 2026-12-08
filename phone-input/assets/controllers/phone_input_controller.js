/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Formats the digits with the pattern of the country. Validate the number again on the server.
 */
export default class extends Controller {
    static targets = ['country', 'input', 'value', 'check'];

    connect() {
        this.format();
    }

    format() {
        const { dial, pattern, trunk } = this.countryTarget.selectedOptions[0].dataset;
        let digits = this.inputTarget.value.replace(/\D/g, '');
        if (trunk && digits.startsWith(trunk)) {
            digits = digits.slice(trunk.length);
        }

        const size = (pattern.match(/#/g) ?? []).length;
        digits = digits.slice(0, size);

        let used = 0;
        let text = '';
        for (const char of pattern) {
            if (used >= digits.length) {
                break;
            }
            text += char === '#' ? digits[used++] : char;
        }
        this.inputTarget.value = text;
        this.inputTarget.placeholder = pattern.replace(/#/g, '0');

        const complete = digits.length === size;
        this.checkTarget.classList.toggle('opacity-0', !complete);
        const value = digits ? `+${dial}${digits}` : '';
        if (this.hasValueTarget) {
            this.valueTarget.value = value;
        }
        this.dispatch('change', { detail: { value, complete } });
    }
}
