/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static values = {
        value: String,
    };

    async copy() {
        await navigator.clipboard.writeText(this.valueValue);

        this.element.dataset.copied = '';
        clearTimeout(this.timeout);
        this.timeout = setTimeout(() => delete this.element.dataset.copied, 1600);
    }

    disconnect() {
        clearTimeout(this.timeout);
    }
}
