import { html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { baseStyles } from './styles.js';
import { TufteElement } from './base/tufte-element.js';

/**
 * Chapter epigraph with quotes.
 *
 * @slot - Blockquote elements containing epigraph quotes
 *
 * @example
 * ```html
 * <tufte-epigraph>
 *   <blockquote>
 *     <p>Quote text here...</p>
 *     <footer>Author, Source</footer>
 *   </blockquote>
 * </tufte-epigraph>
 * ```
 */
@customElement('tufte-epigraph')
export class TufteEpigraph extends TufteElement {
  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
        margin: 5em 0;
      }

      ::slotted(blockquote) {
        margin-top: 3em;
        margin-bottom: 3em;
        font-size: calc(1.4 * var(--tufte-rem));
      }

      ::slotted(blockquote),
      ::slotted(blockquote p) {
        font-style: italic;
      }

      ::slotted(blockquote footer) {
        font-style: normal;
        font-size: calc(1.1 * var(--tufte-rem));
        text-align: right;
      }

      ::slotted(blockquote footer cite) {
        font-style: italic;
      }
    `,
  ];

  render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'tufte-epigraph': TufteEpigraph;
  }
}
