/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

const MAC = /Mac|iPhone|iPad/.test(navigator.platform);
const SYMBOLS = {
    mod: MAC ? '⌘' : 'Ctrl',
    ctrl: MAC ? '⌃' : 'Ctrl',
    alt: MAC ? '⌥' : 'Alt',
    shift: MAC ? '⇧' : 'Shift',
    meta: MAC ? '⌘' : 'Win',
    enter: '↵',
    escape: 'Esc',
    arrowup: '↑',
    arrowdown: '↓',
    arrowleft: '←',
    arrowright: '→',
    ' ': 'Space',
};

export default class extends Controller {
    static targets = ['button', 'keys', 'input', 'hint'];

    static values = {
        shortcut: String,
        requireModifier: Boolean,
    };

    shortcutValueChanged() {
        const keys = this.shortcutValue ? this.shortcutValue.split('+') : [];
        this.keysTarget.replaceChildren(
            ...(keys.length
                ? keys.map((key) =>
                      Object.assign(document.createElement('kbd'), {
                          textContent: SYMBOLS[key] ?? key.toUpperCase(),
                          className: 'grid h-6 min-w-6 place-items-center rounded-lg border border-b-2 border-input bg-popover px-1.5 font-sans text-xs',
                      }),
                  )
                : ['Not set']),
        );
        if (this.hasInputTarget) {
            this.inputTarget.value = this.shortcutValue;
        }
    }

    record() {
        this.buttonTarget.dataset.recording = '';
        this.keysTarget.textContent = 'Press keys…';
        this.hintTarget.textContent = 'Escape cancels.';
    }

    stop() {
        delete this.buttonTarget.dataset.recording;
        this.hintTarget.textContent = '';
        this.shortcutValueChanged();
    }

    clear() {
        this.stop();
        this.shortcutValue = '';
        this.dispatch('change', { detail: { value: '' } });
    }

    capture(event) {
        if (!('recording' in this.buttonTarget.dataset) || event.key === 'Tab') {
            return;
        }
        event.preventDefault();
        event.stopPropagation();

        if (event.key === 'Escape') {
            this.stop();
            return;
        }
        if (['Control', 'Shift', 'Alt', 'Meta', 'CapsLock'].includes(event.key)) {
            return;
        }

        const modifiers = [
            (MAC ? event.metaKey : event.ctrlKey) && 'mod',
            MAC && event.ctrlKey && 'ctrl',
            !MAC && event.metaKey && 'meta',
            event.altKey && 'alt',
            event.shiftKey && 'shift',
        ].filter(Boolean);

        if (this.requireModifierValue && !modifiers.some((m) => m !== 'shift')) {
            this.hintTarget.textContent = `Add ${SYMBOLS.mod} or ${SYMBOLS.alt}.`;
            return;
        }

        this.shortcutValue = [...modifiers, event.key.toLowerCase()].join('+');
        this.stop();
        this.dispatch('change', { detail: { value: this.shortcutValue } });
    }
}
