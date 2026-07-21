import { css } from 'lit';

/**
 * Shared Tufte styles for the web components.
 *
 * Colors and fonts are exposed as CSS custom properties so a client app can
 * override them from its own stylesheet, e.g.:
 *
 * ```css
 * tufte-article {
 *   --tufte-font-family: Georgia, serif;
 *   --tufte-font-size: 16px;   // scales the whole type ramp (see --tufte-rem)
 *   --tufte-text-color: #222;
 *   --tufte-background-color: #fff;
 * }
 * ```
 *
 * Custom properties inherit across the shadow DOM boundary, so setting them on
 * the host (or any ancestor) reaches the encapsulated styles. Each is consumed
 * with a `var(--token, <default>)` fallback, so leaving one unset preserves the
 * Tufte defaults. Theming (dark mode etc.) is the client's responsibility:
 * point these at your own variables and toggle them however you like.
 *
 * NOTE on `--tufte-rem`: the original CSS was built on a 15px `html` root and
 * sized everything in `rem`. A component can't set the document root, and a raw
 * `rem` ignores `--tufte-font-size` entirely (that was a real bug in the first
 * port). So the type ramp is expressed as `calc(n * var(--tufte-rem))`, where
 * `--tufte-rem` derives from `--tufte-font-size`. Changing `--tufte-font-size`
 * now actually rescales the text.
 */
export const baseStyles = css`
  :host {
    --tufte-rem: var(--tufte-font-size, 15px);
    font-family: var(
      --tufte-font-family,
      et-book, Palatino, "Palatino Linotype", "Palatino LT STD", "Book Antiqua", Georgia, serif
    );
    color: var(--tufte-text-color, #111);
  }
`;

/**
 * Styles shared by the sidenote and margin-note components (float layout, the
 * mobile toggle, and the responsive breakpoint).
 *
 * Numbering deliberately does NOT use CSS counters. CSS counters are scoped per
 * shadow tree, so a `counter-reset` on `<tufte-article>` never reaches the
 * `counter-increment` inside each note's own shadow root — every note would read
 * "1". The number is therefore computed in JS (`NumberedNote.ordinal`) and
 * rendered as real text; the `.sidenote-marker` / `.sidenote-ref` rules below
 * just position that text.
 */
export const sidenoteStyles = css`
  .sidenote,
  .marginnote {
    float: right;
    clear: right;
    margin-right: -60%;
    width: 50%;
    margin-top: 0.3rem;
    margin-bottom: 0;
    font-size: calc(1.1 * var(--tufte-rem));
    line-height: 1.3;
    vertical-align: baseline;
    position: relative;
  }

  .sidenote-marker,
  .sidenote-ref {
    font-family: var(--tufte-numerals-font-family, et-book-roman-old-style);
    font-size: calc(1 * var(--tufte-rem));
    position: relative;
    vertical-align: baseline;
    top: -0.5rem;
  }

  .sidenote-marker {
    left: 0.1rem;
  }

  input.margin-toggle {
    display: none;
  }

  label.sidenote-number {
    display: inline-block;
    max-height: 2rem;
  }

  label.margin-toggle:not(.sidenote-number) {
    display: none;
  }

  @media (max-width: 760px) {
    label.margin-toggle:not(.sidenote-number) {
      display: inline;
    }

    .sidenote,
    .marginnote {
      display: none;
    }

    .margin-toggle:checked + .sidenote,
    .margin-toggle:checked + .marginnote {
      display: block;
      float: left;
      left: 1rem;
      clear: both;
      width: 95%;
      margin: 1rem 2.5%;
      vertical-align: baseline;
      position: relative;
    }

    label {
      cursor: pointer;
    }
  }
`;
