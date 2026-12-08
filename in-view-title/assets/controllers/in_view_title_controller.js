/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    connect() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        this.element.dataset.waiting = '';
        this.observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    delete this.element.dataset.waiting;
                    this.observer.disconnect();
                }
            },
            { threshold: 0.6 },
        );
        this.observer.observe(this.element);
    }

    disconnect() {
        this.observer?.disconnect();
    }
}
