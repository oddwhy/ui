/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    toggle() {
        const apply = () => {
            const dark = document.documentElement.classList.toggle('dark');
            localStorage.setItem('user-theme', dark ? 'dark' : 'light');
            this.dispatch('change', { detail: { theme: dark ? 'dark' : 'light' } });
        };

        if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            apply();
            return;
        }

        document.startViewTransition(apply).ready.then(() => {
            document.documentElement.animate(
                { clipPath: ['inset(100% 0 0 0)', 'inset(0 0 0 0)'] },
                { duration: 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' },
            );
        });
    }
}
