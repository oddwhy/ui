/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Dispatches `checkpoint:restore` when the user asks to rewind.
 */
export default class extends Controller {
    restore() {
        this.dispatch('restore');
    }
}
