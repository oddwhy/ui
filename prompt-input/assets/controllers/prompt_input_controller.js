/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

/**
 * Enter sends, Shift + Enter adds a line. "Stop" and Escape dispatch `prompt-input:stop`.
 * The textarea is found in the element, so a Symfony Form widget works as is.
 * While `data-prompt-input-busy-value` is "true", such as during an upload, the composer does not send.
 */
export default class extends Controller {
    static targets = ['send', 'stopButton', 'files', 'list'];

    static values = { busy: Boolean };

    connect() {
        this.refresh();
    }

    submitOnEnter(event) {
        if (event.key !== 'Enter' || event.shiftKey || event.isComposing || event.target.tagName !== 'TEXTAREA') {
            return;
        }

        event.preventDefault();
        if (this.hasSendTarget && !this.sendTarget.disabled) {
            this.sendTarget.click();
        }
    }

    busyValueChanged() {
        this.refresh();
    }

    refresh() {
        const textarea = this.element.querySelector('textarea');
        if (this.hasSendTarget && textarea) {
            const hasFiles = this.hasFilesTarget && this.filesTarget.files.length > 0;
            this.sendTarget.disabled = textarea.disabled || this.busyValue || (textarea.value.trim() === '' && !hasFiles);
        }
    }

    clear() {
        const textarea = this.element.querySelector('textarea');
        textarea.value = '';
        textarea.dispatchEvent(new Event('input', { bubbles: true }));
        if (this.hasFilesTarget) {
            this.#setFiles([]);
        }
    }

    stop() {
        if (this.hasStopButtonTarget) {
            this.dispatch('stop');
        }
    }

    pick() {
        this.filesTarget.click();
    }

    dragOver(event) {
        if (this.hasFilesTarget) {
            event.preventDefault();
            this.element.dataset.over = '';
        }
    }

    dragLeave() {
        delete this.element.dataset.over;
    }

    drop(event) {
        if (!this.hasFilesTarget) {
            return;
        }

        event.preventDefault();
        this.dragLeave();
        this.#setFiles([...this.filesTarget.files, ...event.dataTransfer.files]);
    }

    paste(event) {
        if (this.hasFilesTarget && event.clipboardData.files.length) {
            this.#setFiles([...this.filesTarget.files, ...event.clipboardData.files]);
        }
    }

    removeFile({ params: { index } }) {
        this.#setFiles([...this.filesTarget.files].filter((_, i) => i !== index));
    }

    renderFiles() {
        this.listTarget.replaceChildren(
            ...[...this.filesTarget.files].map((file, index) => {
                const item = document.createElement('li');
                item.className = 'inline-flex h-7 max-w-48 items-center gap-1.5 rounded-lg border border-border bg-muted/60 ps-2 pe-1 text-xs';

                const name = Object.assign(document.createElement('span'), { className: 'truncate', textContent: file.name });
                const remove = Object.assign(document.createElement('button'), { type: 'button', className: 'px-1 text-muted-foreground hover:text-foreground', textContent: '×' });
                remove.setAttribute('aria-label', `Remove ${file.name}`);
                remove.dataset.action = 'prompt-input#removeFile';
                remove.dataset.promptInputIndexParam = index;

                item.append(name, remove);

                return item;
            }),
        );
        this.refresh();
    }

    #setFiles(files) {
        const transfer = new DataTransfer();
        files.forEach((file) => transfer.items.add(file));
        this.filesTarget.files = transfer.files;
        this.renderFiles();
    }
}
