import { html, css } from 'lit';
import { customElement } from 'lit/decorators.js';
import { baseStyles } from './styles.js';
import { TufteElement } from './base/tufte-element.js';

/**
 * Body text with Tufte typography.
 *
 * Encapsulates the paragraph metrics (font size, line height, vertical rhythm)
 * in its own shadow DOM, so they apply no matter how deeply the paragraph is
 * nested inside `<tufte-article>`. This is the recommended replacement for a raw
 * `<p>`, which only picks up the article's `::slotted(p)` rules when it is a
 * *direct* child of `<tufte-article>`.
 *
 * @slot - Paragraph content (text, sidenotes, margin notes, new thoughts...)
 *
 * @example
 * ```html
 * <tufte-article>
 *   <section>
 *     <tufte-paragraph>
 *       Body text with a sidenote<tufte-sidenote>Note</tufte-sidenote>.
 *     </tufte-paragraph>
 *   </section>
 * </tufte-article>
 * ```
 */
@customElement('tufte-paragraph')
export class TufteParagraph extends TufteElement {
  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
        font-size: calc(1.4 * var(--tufte-rem));
        line-height: calc(2 * var(--tufte-rem));
        margin-top: 1.4rem;
        margin-bottom: 1.4rem;
        padding-right: 0;
        vertical-align: baseline;
      }

      /* No special-casing for "first paragraph after a heading": as a display:block
         host, this element's top margin already collapses with the preceding
         heading's bottom margin, matching the raw-<p> behaviour in tufte.css.
         (The first port used :host(:first-child) here, which only matches when
         the paragraph is the very first child of its parent — not the intended
         "directly after a heading" case.) */
    `,
  ];

  render() {
    return html`<slot></slot>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'tufte-paragraph': TufteParagraph;
  }
}
