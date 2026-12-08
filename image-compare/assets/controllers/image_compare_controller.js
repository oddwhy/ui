/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    move({ target }) {
        this.element.style.setProperty('--position', `${target.value}%`);
    }
}
