import { LitElement } from 'lit';
import { ensureFontFaces } from '../fonts.js';

/**
 * Base class for every Tufte component.
 *
 * Its one job is to guarantee the et-book `@font-face` rules exist in the
 * document the first time any Tufte element connects — without baking the font
 * blob into every shadow root. Subclasses add their own `static styles`
 * (typically starting with `baseStyles` from `styles.ts`).
 */
export class TufteElement extends LitElement {
  connectedCallback(): void {
    super.connectedCallback();
    ensureFontFaces();
  }
}
