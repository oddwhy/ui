/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

const LEVELS = ['No password', 'Weak', 'Fair', 'Good', 'Strong'];
const COLORS = ['bg-input', 'bg-destructive', 'bg-warning', 'bg-success', 'bg-success'];

/**
 * A hint for the user, not a security check: validate the password on the server.
 */
export default class extends Controller {
    static targets = ['input', 'bar', 'level', 'rule'];

    static values = {
        min: { type: Number, default: 12 },
    };

    check() {
        const password = this.inputTarget.value;
        const met = {
            length: [...password].length >= this.minValue,
            case: /\p{Ll}/u.test(password) && /\p{Lu}/u.test(password),
            number: /\d/.test(password),
            symbol: /[^\p{L}\d\s]/u.test(password),
        };
        this.ruleTargets.forEach((rule) => rule.toggleAttribute('data-met', met[rule.dataset.rule]));

        let level = password ? Math.max(1, Object.values(met).filter(Boolean).length) : 0;
        if (level > 1 && !met.length) {
            level = Math.min(level, 2);
        }

        this.element.dataset.level = level;
        this.levelTarget.textContent = LEVELS[level];
        this.barTargets.forEach((bar, index) => {
            bar.classList.remove(...COLORS);
            bar.classList.add(index < level ? COLORS[level] : 'bg-input');
        });
        this.dispatch('change', { detail: { level } });
    }

    reveal({ currentTarget }) {
        const show = this.inputTarget.type === 'password';
        this.inputTarget.type = show ? 'text' : 'password';
        currentTarget.setAttribute('aria-pressed', String(show));
    }
}
