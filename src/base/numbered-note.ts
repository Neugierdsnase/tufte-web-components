import { property } from 'lit/decorators.js';
import { TufteElement } from './tufte-element.js';

/**
 * Per-prefix instance counters. Incremented in document order as elements are
 * constructed, which is identical on the server and the client — so the ids we
 * generate are stable across SSR hydration (unlike the original port's
 * `Math.random()` ids, which mismatched on rehydrate).
 */
const counters = new Map<string, number>();

/**
 * Shared behaviour for `<tufte-sidenote>` and `<tufte-marginnote>`: an optional
 * client-supplied id, a deterministic fallback id, and the JS-computed ordinal
 * used for the visible number.
 *
 * Numbering deliberately does NOT use CSS counters: they are scoped per shadow
 * tree, so a `counter-reset` on `<tufte-article>` never reaches the
 * `counter-increment` inside each note's own shadow root. The ordinal is
 * computed in JS instead (see `ordinal` below) and rendered as real text — see
 * the fuller note in `styles.ts`.
 */
export abstract class NumberedNote extends TufteElement {
  /** Prefix for the generated id, e.g. `"sn"` or `"mn"`. */
  protected abstract get idPrefix(): string;

  /** Client-supplied id. Auto-generated deterministically when empty. */
  @property({ type: String })
  noteId = '';

  private _generatedId = '';

  connectedCallback(): void {
    super.connectedCallback();
    if (!this.noteId && !this._generatedId) {
      const n = (counters.get(this.idPrefix) ?? 0) + 1;
      counters.set(this.idPrefix, n);
      this._generatedId = `${this.idPrefix}-${n}`;
    }
  }

  /** The id used to wire the toggle `<label for>` to its `<input>`. */
  protected get noteIdentifier(): string {
    return this.noteId || this._generatedId;
  }

  /**
   * Document-order ordinal of this note among all elements sharing its tag name.
   * This is the value each note renders as its visible number.
   */
  protected get ordinal(): number {
    const tag = this.tagName.toLowerCase();
    const all = Array.from(document.getElementsByTagName(tag));
    return all.indexOf(this) + 1;
  }
}
