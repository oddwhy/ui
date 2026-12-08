/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Dispatches `onboarding-checklist:change` with the finished ids: save them there.
 */
export default class extends Controller {
    static targets = ['title', 'count', 'bar', 'step'];

    static values = {
        title: String,
        done: String,
    };

    toggle({ currentTarget }) {
        const step = currentTarget.closest('li');
        const checked = step.toggleAttribute('data-done');
        currentTarget.setAttribute('aria-pressed', String(checked));

        const completed = this.stepTargets.filter((s) => s.hasAttribute('data-done')).map((s) => s.dataset.id);
        this.countTarget.textContent = `${completed.length}/${this.stepTargets.length}`;
        this.barTarget.style.width = `${(completed.length / this.stepTargets.length) * 100}%`;
        this.titleTarget.textContent = completed.length === this.stepTargets.length ? this.doneValue : this.titleValue;
        this.dispatch('change', { detail: { completed } });
    }
}
