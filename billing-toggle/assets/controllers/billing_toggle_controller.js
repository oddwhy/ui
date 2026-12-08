/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Updates every price of the page and dispatches `billing-toggle:change`.
 */
export default class extends Controller {
    change({ target }) {
        for (const price of document.querySelectorAll('[data-slot="billing-price"]')) {
            const amount = JSON.parse(price.dataset.amounts)[target.value];
            if (amount === undefined) {
                continue;
            }
            const text = price.querySelector('[data-price]');
            text.textContent = `${amount} ${price.dataset.currency}`;
            text.animate([{ opacity: 0, translate: '0 0.4em' }, { opacity: 1, translate: '0 0' }], 240);
        }
        this.dispatch('change', { detail: { value: target.value } });
    }
}
