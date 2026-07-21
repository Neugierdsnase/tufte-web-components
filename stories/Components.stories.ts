import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '../src/index.js';

const meta: Meta = {
  title: 'Tufte/Components',
};
export default meta;

type Story = StoryObj;

export const Sidenotes: Story = {
  render: () => html`
    <tufte-article>
      <section>
        <tufte-paragraph>
          First note<tufte-sidenote>One</tufte-sidenote>, second
          note<tufte-sidenote>Two</tufte-sidenote>, third
          note<tufte-sidenote>Three</tufte-sidenote>.
        </tufte-paragraph>
      </section>
    </tufte-article>
  `,
};

export const FigureNoCaption: Story = {
  render: () => html`
    <tufte-article>
      <section>
        <tufte-figure>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Minard.png/640px-Minard.png"
            alt="Minard's map"
          />
        </tufte-figure>
      </section>
    </tufte-article>
  `,
};

export const Epigraph: Story = {
  render: () => html`
    <tufte-article>
      <tufte-epigraph>
        <blockquote>
          <p>For a successful technology, reality must take precedence over public relations.</p>
          <footer>Richard Feynman</footer>
        </blockquote>
      </tufte-epigraph>
    </tufte-article>
  `,
};
