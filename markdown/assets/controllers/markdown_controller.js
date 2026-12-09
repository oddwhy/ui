/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

// A single line break is a line break: models write verse and lists that way.
marked.use({ gfm: true, breaks: true });

// The text can come from a model, and markdown may hold HTML: nothing that can run code or call out is kept.
DOMPurify.addHook('afterSanitizeAttributes', (node) => {
    if (node.tagName === 'A') {
        node.setAttribute('target', '_blank');
        node.setAttribute('rel', 'noopener noreferrer nofollow');
    }
});

const SANITIZE = {
    USE_PROFILES: { html: true },
    // An image would let a reply send data to another site through its address, and the rest is for forms and frames.
    FORBID_TAGS: ['img', 'picture', 'source', 'style', 'form', 'input', 'button', 'textarea', 'select', 'iframe'],
    FORBID_ATTR: ['style'],
};

/**
 * Shows markdown as HTML, and keeps up while the text is still coming.
 *
 * The markdown is the text of the element, or "data-markdown-source-value" when the text grows:
 * `element.dataset.markdownSourceValue = text` renders it again, at most once per frame.
 * While "data-markdown-streaming-value" is true, a caret marks the end of the text.
 */
export default class extends Controller {
    static values = {
        source: String,
        streaming: Boolean,
    };

    connect() {
        // The text that the page came with is the markdown.
        if (this.sourceValue === '') {
            this.sourceValue = this.element.textContent;
        }
    }

    disconnect() {
        cancelAnimationFrame(this.frame);
        this.frame = null;
    }

    sourceValueChanged() {
        this.#schedule();
    }

    streamingValueChanged() {
        this.#schedule();
    }

    #schedule() {
        if (this.frame || this.sourceValue === '') {
            return;
        }

        this.frame = requestAnimationFrame(() => {
            this.frame = null;
            this.#render();
        });
    }

    #render() {
        this.element.innerHTML = DOMPurify.sanitize(marked.parse(this.sourceValue, { async: false }), SANITIZE);
        this.element.dataset.rendered = '';

        if (this.streamingValue) {
            // After the last word, so that the caret follows the text instead of sitting under it. It goes down into an
            // element only when that element ends the text: "<strong>a</strong> b" ends with " b", not with the strong.
            let last = this.element;
            for (;;) {
                let child = last.lastChild;
                while (child && Node.TEXT_NODE === child.nodeType && '' === child.textContent.trim()) {
                    child = child.previousSibling;
                }
                if (!child || Node.ELEMENT_NODE !== child.nodeType || 'BR' === child.tagName) {
                    break;
                }
                last = child;
            }

            // The component styles it with "[&_[data-caret]]".
            const caret = document.createElement('span');
            caret.dataset.caret = '';
            caret.setAttribute('aria-hidden', 'true');
            last.append(caret);
        }
    }
}
