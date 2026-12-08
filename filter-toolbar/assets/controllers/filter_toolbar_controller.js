/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    disconnect() {
        clearTimeout(this.timeout);
    }

    submit(event) {
        if (event.target.type !== 'search') {
            this.element.requestSubmit();
        }
    }

    debounce() {
        clearTimeout(this.timeout);
        this.timeout = setTimeout(() => this.element.requestSubmit(), 350);
    }

    reset() {
        this.element.querySelectorAll('input[type="search"], select').forEach((field) => (field.value = ''));
        this.element.requestSubmit();
    }
}
