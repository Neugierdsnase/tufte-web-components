import type { Preview } from '@storybook/web-components';
import { ensureFontFaces } from '../src/fonts.js';

// Inject the et-book @font-face rules once for the whole Storybook document.
ensureFontFaces();

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: 'tufte',
      values: [
        { name: 'tufte', value: '#fffff8' },
        { name: 'dark', value: '#151515' },
      ],
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
