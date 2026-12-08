/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static values = {
        text: String,
    };

    textValueChanged() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            this.element.textContent = this.textValue;
            return;
        }

        this.element.setAttribute('aria-label', this.textValue);
        this.element.replaceChildren(
            ...[...this.textValue].map((letter, index) => {
                const box = Object.assign(document.createElement('span'), { className: 'inline-block overflow-hidden align-bottom whitespace-pre' });
                box.setAttribute('aria-hidden', 'true');
                const glyph = Object.assign(document.createElement('span'), { className: 'inline-block', textContent: letter });
                box.append(glyph);
                glyph.animate([{ translate: '0 100%' }, { translate: '0 -60%' }, { translate: '0 0' }], { duration: 520, delay: index * 30, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' });
                return box;
            }),
        );
    }
}
