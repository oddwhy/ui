/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    static targets = ['word'];

    connect() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        const hidden = ['opacity-0', 'translate-y-2', 'blur-[4px]'];
        this.wordTargets.forEach((word) => word.classList.add(...hidden));
        this.observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                this.wordTargets.forEach((word) => word.classList.remove(...hidden));
                this.observer.disconnect();
            }
        });
        this.observer.observe(this.element);
    }

    disconnect() {
        this.observer?.disconnect();
    }
}
