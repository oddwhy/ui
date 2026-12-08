/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

const ALLOWED = new Set(['P', 'BR', 'DIV', 'B', 'STRONG', 'I', 'EM', 'U', 'S', 'CODE', 'PRE', 'H1', 'H2', 'H3', 'UL', 'OL', 'LI', 'BLOCKQUOTE', 'A', 'HR']);

/**
 * Keeps only the tags of the editor and safe link targets. This protects the page of the
 * writer, not your application: sanitize the HTML again on the server before you show it.
 */
function clean(html) {
    const body = new DOMParser().parseFromString(html, 'text/html').body;

    for (const element of [...body.querySelectorAll('*')].reverse()) {
        if (!ALLOWED.has(element.tagName)) {
            element.tagName === 'SCRIPT' || element.tagName === 'STYLE' ? element.remove() : element.replaceWith(...element.childNodes);
            continue;
        }
        const href = element.getAttribute('href');
        [...element.attributes].forEach((attribute) => element.removeAttribute(attribute.name));
        if (element.tagName === 'A' && /^(https?:|mailto:|\/|#)/i.test(href ?? '')) {
            element.setAttribute('href', href);
            element.setAttribute('rel', 'noopener noreferrer');
        }
    }

    return body.innerHTML;
}

export default class extends Controller {
    static targets = ['editor', 'input'];

    connect() {
        this.editorTarget.innerHTML = clean(this.inputTarget.value);
    }

    keep(event) {
        // A button press must not move the selection out of the editor.
        event.preventDefault();
    }

    run({ params: { command } }) {
        this.editorTarget.focus();

        if (command === 'createLink') {
            const url = prompt('Link address');
            if (url && /^(https?:|mailto:|\/)/i.test(url)) {
                document.execCommand('createLink', false, url);
            }
        } else if (['h2', 'blockquote', 'pre'].includes(command)) {
            document.execCommand('formatBlock', false, command);
        } else {
            document.execCommand(command);
        }
        this.sync();
    }

    shortcut(event) {
        if (event.key !== ' ') {
            return;
        }

        const selection = getSelection();
        const text = selection.anchorNode?.textContent ?? '';
        const marks = { '#': 'h2', '##': 'h3', '>': 'blockquote', '-': 'insertUnorderedList', '1.': 'insertOrderedList' };
        const mark = text.trim();

        if (mark in marks && selection.anchorOffset === mark.length + 1) {
            const range = document.createRange();
            range.selectNodeContents(selection.anchorNode);
            selection.removeAllRanges();
            selection.addRange(range);
            document.execCommand('delete');
            const command = marks[mark];
            command.startsWith('insert') ? document.execCommand(command) : document.execCommand('formatBlock', false, command);
            this.sync();
        }
    }

    paste(event) {
        event.preventDefault();
        const html = event.clipboardData.getData('text/html');
        html ? document.execCommand('insertHTML', false, clean(html)) : document.execCommand('insertText', false, event.clipboardData.getData('text/plain'));
        this.sync();
    }

    sync() {
        const editor = this.editorTarget;
        if (editor.textContent === '' && !editor.querySelector('li, hr')) {
            editor.innerHTML = '';
        }
        this.inputTarget.value = editor.innerHTML;
        this.inputTarget.dispatchEvent(new Event('change', { bubbles: true }));
    }
}
