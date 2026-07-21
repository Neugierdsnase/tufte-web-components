import { html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { baseStyles } from './styles.js';
import { TufteElement } from './base/tufte-element.js';

/**
 * Small-caps lead-in for the start of a section.
 *
 * Sized in `em` so it stays proportional to the surrounding body text rather
 * than being pinned to an absolute size.
 *
 * @slot - Text to be rendered in small caps
 *
 * @example
 * ```html
 * <tufte-paragraph>
 *   <tufte-newthought>In his later books</tufte-newthought>, Tufte starts each section...
 * </tufte-paragraph>
 * ```
 */
@customElement('tufte-newthought')
export class TufteNewthought extends TufteElement {
  static styles = [
    baseStyles,
    css`
      :host {
        font-variant: small-caps;
        font-size: 1.2em;
      }
    `,
  ];

  render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'tufte-newthought': TufteNewthought;
  }
}
