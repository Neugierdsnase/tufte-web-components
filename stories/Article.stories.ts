import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '../src/index.js';

const meta: Meta = {
  title: 'Tufte/Article',
  parameters: { layout: 'fullscreen' },
};
export default meta;

type Story = StoryObj;

export const FullArticle: Story = {
  render: () => html`
    <tufte-article>
      <article>
        <h1>Tufte Web Components</h1>
        <p class="subtitle">A faithful port of Tufte CSS</p>
        <section>
          <tufte-paragraph>
            <tufte-newthought>In his later books</tufte-newthought>, Tufte
            increasingly focused on the tight integration of text and graphics.
            This sentence has a sidenote<tufte-sidenote
              >Sidenotes are numbered and set in the margin.</tufte-sidenote
            >
            and later another one<tufte-sidenote
              >The second note should read "2".</tufte-sidenote
            >.
          </tufte-paragraph>
          <tufte-paragraph>
            Here is a margin note<tufte-marginnote
              >Margin notes are like sidenotes but unnumbered.</tufte-marginnote
            >
            in the flow of text.
          </tufte-paragraph>
        </section>
        <section>
          <h2>On typography</h2>
          <tufte-epigraph>
            <blockquote>
              <p>The commonality between science and art is in trying to see profoundly.</p>
              <footer>Edward Tufte</footer>
            </blockquote>
          </tufte-epigraph>
          <tufte-figure>
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Minard.png/640px-Minard.png"
              alt="Minard's map"
            />
            <span slot="caption">Charles Minard's 1869 chart of Napoleon's Russian campaign.</span>
          </tufte-figure>
        </section>
      </article>
    </tufte-article>
  `,
};

export const Themed: Story = {
  parameters: { backgrounds: { default: 'dark' } },
  render: () => html`
    <tufte-article
      style="--tufte-background-color:#151515;--tufte-text-color:#ddd;--tufte-font-size:16px"
    >
      <article>
        <h1>Dark & rescaled</h1>
        <section>
          <tufte-paragraph>
            Colors come from <code>--tufte-text-color</code> /
            <code>--tufte-background-color</code>, and this article is set at
            <code>--tufte-font-size:16px</code> so the whole type ramp scales up.
          </tufte-paragraph>
        </section>
      </article>
    </tufte-article>
  `,
};
