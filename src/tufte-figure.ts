import { html, css } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { baseStyles } from './styles.js';
import { TufteElement } from './base/tufte-element.js';

/**
 * Figure with an optional fullwidth mode and a margin caption.
 *
 * The caption wrapper is only rendered when something is actually slotted into
 * `caption`, so a caption-less figure doesn't leave an empty floated box in the
 * margin (the first port always emitted the wrapper).
 *
 * @slot - Figure content (img, etc.)
 * @slot caption - Figure caption (appears as a margin note)
 *
 * @example
 * ```html
 * <tufte-figure>
 *   <img src="example.png" alt="Example" />
 *   <span slot="caption">Caption text here</span>
 * </tufte-figure>
 * ```
 */
@customElement('tufte-figure')
export class TufteFigure extends TufteElement {
  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
        padding: 0;
        border: 0;
        font-size: 100%;
        font: inherit;
        vertical-align: baseline;
        max-width: 55%;
        margin: 0 0 3em 0;
      }

      :host([fullwidth]) {
        max-width: 100%;
        width: 100%;
      }

      ::slotted(img) {
        max-width: 100%;
        height: auto;
      }

      :host([fullwidth]) ::slotted(img) {
        width: 100%;
      }

      .caption {
        float: right;
        clear: right;
        margin-top: 0;
        margin-bottom: 0;
        font-size: calc(1.1 * var(--tufte-rem));
        line-height: 1.6;
        vertical-align: baseline;
        position: relative;
        max-width: 40%;
      }

      :host([fullwidth]) .caption {
        margin-right: 24%;
      }

      @media (max-width: 760px) {
        :host {
          max-width: 90%;
        }

        .caption,
        :host([fullwidth]) .caption {
          margin-right: 0%;
          max-width: none;
        }

        ::slotted(img) {
          width: 100%;
        }
      }
    `,
  ];

  /** Whether this is a fullwidth figure. */
  @property({ type: Boolean, reflect: true })
  fullwidth = false;

  @state()
  private _hasCaption = false;

  private _onCaptionSlotChange(e: Event) {
    const slot = e.target as HTMLSlotElement;
    this._hasCaption = slot.assignedNodes({ flatten: true }).length > 0;
  }

  render() {
    return html`
      <slot></slot>
      <div class="caption" ?hidden=${!this._hasCaption}>
        <slot name="caption" @slotchange=${this._onCaptionSlotChange}></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'tufte-figure': TufteFigure;
  }
}
