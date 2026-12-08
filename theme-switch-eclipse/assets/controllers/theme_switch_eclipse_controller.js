/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
    toggle() {
        const dark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('user-theme', dark ? 'dark' : 'light');
        this.dispatch('change', { detail: { theme: dark ? 'dark' : 'light' } });
    }
}
