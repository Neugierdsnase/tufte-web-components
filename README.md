# tufte-web-components

Edward Tufte's typography as framework-agnostic [Lit](https://lit.dev) web
components — a clean re-port of [Tufte CSS](https://edwardtufte.github.io/tufte-css/)
with real SSR and client-themeable colors and fonts.

This is a rebuild of an earlier port, fixing a set of correctness and packaging
issues (broken `exports`, a no-op SSR module, sidenote numbering that didn't
survive the shadow DOM split, an inert `--tufte-font-size`, and more).

## Install

```bash
npm install tufte-web-components lit
# optional, server-only:
npm install @lit-labs/ssr
```

## Use

```html
<script type="module">
  import 'tufte-web-components';
</script>

<tufte-article>
  <article>
    <h1>My Article</h1>
    <section>
      <tufte-paragraph>
        <tufte-newthought>Body text</tufte-newthought> with a
        sidenote<tufte-sidenote>Set in the margin, auto-numbered.</tufte-sidenote>.
      </tufte-paragraph>
    </section>
  </article>
</tufte-article>
```

Import a single component instead of the whole library:

```js
import 'tufte-web-components/tufte-sidenote.js';
```

### Fonts

The et-book fonts ship in the package under `et-book/`. Components inject the
`@font-face` rules once per document automatically. If you host the fonts under
a different path, call `ensureFontFaces` yourself before rendering:

```js
import { ensureFontFaces } from 'tufte-web-components/fonts';
ensureFontFaces('/assets/et-book');
```

## Theming

All colors and fonts are CSS custom properties; set them on the host (or any
ancestor) and they inherit through the shadow DOM:

```css
tufte-article {
  --tufte-font-family: Georgia, serif;
  --tufte-font-size: 16px;      /* rescales the entire type ramp */
  --tufte-text-color: #ddd;
  --tufte-background-color: #151515;
  --tufte-numerals-font-family: "et-book-roman-old-style";
}
```

Dark mode is the client's call — point these at your own variables and toggle
them with `prefers-color-scheme`, a `data-theme` attribute, whatever you like.

## Server-side rendering

`tufte-web-components/ssr` renders components to Declarative Shadow DOM, so pages
arrive styled with no flash of unstyled content:

```js
import { renderDocument, createArticle } from 'tufte-web-components/ssr';
import { html } from 'lit';

const doc = await renderDocument(
  createArticle(html`<h1>Title</h1><section><tufte-paragraph>Hi</tufte-paragraph></section>`),
  { title: 'My Article' }
);
```

## Develop

```bash
npm run storybook   # component workbench at :6006
npm test            # Vitest browser tests (Chromium via Playwright)
npm run build       # library build → dist/ (JS + .d.ts)
```

## License

MIT
