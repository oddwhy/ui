/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    toggleWrap(event) {
        const wrap = this.element.toggleAttribute('data-wrap');
        event.currentTarget.setAttribute('aria-pressed', String(wrap));
    }
}
