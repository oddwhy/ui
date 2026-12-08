/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['tab', 'panel'];

    select(event) {
        this.#show(this.tabTargets.indexOf(event.currentTarget));
    }

    next(event) {
        this.#show((this.tabTargets.indexOf(event.currentTarget) + 1) % this.tabTargets.length, true);
    }

    previous(event) {
        this.#show((this.tabTargets.indexOf(event.currentTarget) - 1 + this.tabTargets.length) % this.tabTargets.length, true);
    }

    #show(index, focus = false) {
        this.tabTargets.forEach((tab, i) => tab.setAttribute('aria-selected', String(i === index)));
        this.panelTargets.forEach((panel, i) => (panel.hidden = i !== index));
        if (focus) {
            this.tabTargets[index].focus();
        }
    }
}
