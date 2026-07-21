import { html, css } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { baseStyles, sidenoteStyles } from './styles.js';
import { NumberedNote } from './base/numbered-note.js';

/**
 * Numbered sidenote in the margin.
 *
 * The number is computed in JS (document-order ordinal) and rendered as text,
 * because CSS counters do not cross the shadow DOM boundary — see the note in
 * `styles.ts`.
 *
 * @slot - Sidenote content
 *
 * @example
 * ```html
 * <tufte-paragraph>
 *   Some text with a sidenote<tufte-sidenote>This is a sidenote</tufte-sidenote>.
 * </tufte-paragraph>
 * ```
 */
@customElement('tufte-sidenote')
export class TufteSidenote extends NumberedNote {
  static styles = [
    baseStyles,
    sidenoteStyles,
    css`
      :host,
      .sidenote-wrapper {
        display: inline;
      }
    `,
  ];

  @state()
  private _number = 0;

  protected get idPrefix() {
    return 'sn';
  }

  connectedCallback() {
    super.connectedCallback();
    this._number = this.ordinal;
  }

  render() {
    return html`
      <span class="sidenote-wrapper">
        <label for="${this.noteIdentifier}" class="margin-toggle sidenote-number"
          ><span class="sidenote-marker">${this._number}</span></label
        >
        <input type="checkbox" id="${this.noteIdentifier}" class="margin-toggle" />
        <span class="sidenote"
          ><span class="sidenote-ref">${this._number} </span><slot></slot
        ></span>
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'tufte-sidenote': TufteSidenote;
  }
}
