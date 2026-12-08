/* stimulusFetch: 'lazy' */
import { Controller } from '@hotwired/stimulus';
import { createGlassObject } from './glass_object/renderer.js';

const NUMBERS = ['ior', 'thickness', 'roughness', 'dispersion', 'clearcoat', 'tintDensity', 'depth', 'bevel', 'bevelSegments', 'environmentIntensity', 'scale', 'xOffset', 'yOffset', 'floatIntensity', 'rotationIntensity', 'floatSpeed', 'autoRotateSpeed', 'fov', 'cameraDistance'];

/**
 * Draws an asset as a piece of glass. Dispatches `glass-object:load` once the asset is shown,
 * and `glass-object:error` when it cannot be loaded.
 */
export default class extends Controller {
    static targets = ['canvas', 'fallback'];

    static values = {
        options: Object,
    };

    connect() {
        this.glass = createGlassObject({ canvas: this.canvasTarget }, {
            ...this.#options(),
            onLoad: () => this.dispatch('load'),
            onError: (error) => this.dispatch('error', { detail: { error } }),
        });
        // Without WebGL there is no renderer.
        this.fallbackTarget.hidden = null !== this.glass;
    }

    optionsValueChanged() {
        this.glass?.setOptions(this.#options());
    }

    disconnect() {
        this.glass?.destroy();
        this.glass = null;
    }

    /** Numbers written as plain attributes reach the browser as strings. */
    #options() {
        return Object.fromEntries(Object.entries(this.optionsValue).map(([key, value]) => [key, NUMBERS.includes(key) ? Number(value) : value]));
    }
}
