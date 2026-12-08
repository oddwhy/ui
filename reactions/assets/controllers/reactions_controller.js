/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Dispatches `reactions:toggle` with the emoji and whether it is now yours: save it there.
 */
export default class extends Controller {
    static targets = ['list', 'add', 'picker', 'chip'];

    connect() {
        this.addTarget.popoverTargetElement = this.pickerTarget;
    }

    toggled(event) {
        if (event.newState === 'open') {
            const rect = this.addTarget.getBoundingClientRect();
            const picker = this.pickerTarget;
            picker.style.left = `${Math.max(8, Math.min(rect.left, innerWidth - picker.offsetWidth - 8))}px`;
            picker.style.top = `${rect.top - picker.offsetHeight - 6 > 8 ? rect.top - picker.offsetHeight - 6 : rect.bottom + 6}px`;
        }
    }

    toggle({ currentTarget }) {
        this.#change(currentTarget, currentTarget.getAttribute('aria-pressed') !== 'true');
    }

    pick({ params: { emoji } }) {
        this.pickerTarget.hidePopover();
        let chip = this.listTarget.querySelector(`[data-emoji="${emoji}"]`);
        if (!chip) {
            chip = this.chipTarget.content.firstElementChild.cloneNode(true);
            chip.dataset.emoji = emoji;
            chip.firstElementChild.textContent = emoji;
            this.listTarget.append(chip);
        }
        if (chip.getAttribute('aria-pressed') !== 'true') {
            this.#change(chip, true);
        }
    }

    #change(chip, mine) {
        const count = chip.querySelector('[data-count]');
        const total = Number(count.textContent) + (mine ? 1 : -1);

        chip.setAttribute('aria-pressed', String(mine));
        count.textContent = total;
        chip.animate([{ scale: 1 }, { scale: 1.15 }, { scale: 1 }], 260);
        this.dispatch('toggle', { detail: { emoji: chip.dataset.emoji, mine } });
        if (total <= 0) {
            chip.remove();
        }
    }
}
