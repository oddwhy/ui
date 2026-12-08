/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    select({ params: { id } }) {
        this.dispatch('select', { detail: { id } });
    }
}
