import { html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { baseStyles, sidenoteStyles } from './styles.js';
import { NumberedNote } from './base/numbered-note.js';

/**
 * Unnumbered note in the margin.
 *
 * @slot - Margin note content
 *
 * @example
 * ```html
 * <tufte-paragraph>
 *   Some text with a margin note<tufte-marginnote>This is a margin note</tufte-marginnote>.
 * </tufte-paragraph>
 * ```
 */
@customElement('tufte-marginnote')
export class TufteMarginnote extends NumberedNote {
  static styles = [
    baseStyles,
    sidenoteStyles,
    css`
      :host,
      .marginnote-wrapper {
        display: inline;
      }
    `,
  ];

  /** Symbol used for the mobile toggle (default: ⊕). */
  @property({ type: String })
  symbol = '⊕';

  protected get idPrefix() {
    return 'mn';
  }

  render() {
    return html`
      <span class="marginnote-wrapper">
        <label for="${this.noteIdentifier}" class="margin-toggle">${this.symbol}</label>
        <input type="checkbox" id="${this.noteIdentifier}" class="margin-toggle" />
        <span class="marginnote"><slot></slot></span>
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'tufte-marginnote': TufteMarginnote;
  }
}
