import { beforeEach, describe, expect, it } from 'vitest';
import type { LitElement } from 'lit';
import '../src/index.js';

/** Mount HTML into the document and wait for all Tufte elements to finish updating. */
async function mount(markup: string): Promise<HTMLElement> {
  const host = document.createElement('div');
  host.innerHTML = markup;
  document.body.appendChild(host);

  const upgradables = host.querySelectorAll('*');
  await Promise.all(
    Array.from(upgradables).map(async (el) => {
      if (el.tagName.includes('-')) {
        await customElements.whenDefined(el.tagName.toLowerCase());
        await (el as LitElement).updateComplete;
      }
    })
  );
  return host;
}

beforeEach(() => {
  document.body.innerHTML = '';
});

describe('tufte-paragraph', () => {
  it('applies Tufte body metrics (1.4/2 of the 15px base) when nested in a section', async () => {
    const host = await mount(`
      <tufte-article><section>
        <tufte-paragraph>Body text</tufte-paragraph>
      </section></tufte-article>
    `);
    const p = host.querySelector('tufte-paragraph')!;
    const s = getComputedStyle(p);
    expect(s.display).toBe('block');
    expect(s.fontSize).toBe('21px'); // 1.4 * 15px
    expect(s.lineHeight).toBe('30px'); // 2 * 15px
  });

  it('rescales with --tufte-font-size (the knob is no longer inert)', async () => {
    const host = await mount(`
      <tufte-article style="--tufte-font-size:20px"><section>
        <tufte-paragraph>Body text</tufte-paragraph>
      </section></tufte-article>
    `);
    const p = host.querySelector('tufte-paragraph')!;
    expect(getComputedStyle(p).fontSize).toBe('28px'); // 1.4 * 20px
  });
});

describe('tufte-sidenote numbering', () => {
  it('numbers sidenotes sequentially — the SECOND note must read "2"', async () => {
    const host = await mount(`
      <tufte-article><section>
        <tufte-paragraph>
          a<tufte-sidenote>one</tufte-sidenote>
          b<tufte-sidenote>two</tufte-sidenote>
          c<tufte-sidenote>three</tufte-sidenote>
        </tufte-paragraph>
      </section></tufte-article>
    `);
    const notes = host.querySelectorAll('tufte-sidenote');
    // Read the actual rendered digits (not the unresolved CSS `counter(...)`).
    const marker = (i: number) =>
      notes[i].shadowRoot!.querySelector('.sidenote-marker')!.textContent!.trim();
    expect(marker(0)).toBe('1');
    expect(marker(1)).toBe('2');
    expect(marker(2)).toBe('3');
  });
});

describe('tufte-figure', () => {
  it('does not render a caption box when no caption is slotted', async () => {
    const host = await mount(`
      <tufte-figure><img alt="x" /></tufte-figure>
    `);
    const fig = host.querySelector('tufte-figure')!;
    const caption = fig.shadowRoot!.querySelector('.caption') as HTMLElement;
    expect(caption.hasAttribute('hidden')).toBe(true);
    expect(caption.offsetParent).toBeNull();
  });

  it('renders the caption box when a caption is slotted', async () => {
    const host = await mount(`
      <tufte-figure><img alt="x" /><span slot="caption">hi</span></tufte-figure>
    `);
    const fig = host.querySelector('tufte-figure')!;
    const caption = fig.shadowRoot!.querySelector('.caption') as HTMLElement;
    expect(caption.hasAttribute('hidden')).toBe(false);
  });
});
