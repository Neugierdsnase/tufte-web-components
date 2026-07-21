/**
 * Server-side rendering for the Tufte web components.
 *
 * Uses `@lit-labs/ssr` to render components to **Declarative Shadow DOM**, so the
 * markup arrives already styled and there is no flash of unstyled content before
 * hydration. Unlike the first port, this actually renders — `renderToString`
 * returns real HTML, not `"[object Object]"`.
 *
 * `@lit-labs/ssr` is an optional peer dependency: install it in your server app.
 * This module is server-only; never import it into a browser bundle.
 */

import type { TemplateResult } from 'lit';
import { html } from 'lit';
import { render } from '@lit-labs/ssr';
import { collectResult } from '@lit-labs/ssr/lib/render-result.js';

// Registers the custom elements in the SSR DOM shim so `render()` can emit their
// Declarative Shadow DOM.
import './index.js';

/**
 * Render a Lit template to an HTML string with Declarative Shadow DOM.
 *
 * @example
 * ```ts
 * import { renderToString } from 'tufte-web-components/ssr';
 * import { html } from 'lit';
 *
 * const markup = await renderToString(html`
 *   <tufte-article><h1>My Article</h1></tufte-article>
 * `);
 * ```
 */
export async function renderToString(template: TemplateResult): Promise<string> {
  return collectResult(render(template));
}

/**
 * Render a full HTML document around SSR'd component markup.
 *
 * The returned document loads the components as a module (for hydration), links
 * the et-book fonts, and includes the small amount of critical CSS needed to
 * keep the page from flashing before the module registers.
 */
export async function renderDocument(
  content: TemplateResult,
  options: {
    title?: string;
    lang?: string;
    head?: string;
    /** URL of the module that registers the components (for hydration). */
    moduleScript?: string;
    /** URL prefix for the et-book font files. */
    fontBasePath?: string;
  } = {}
): Promise<string> {
  const {
    title = 'Tufte',
    lang = 'en',
    head = '',
    moduleScript = '/dist/index.js',
    fontBasePath = '/et-book',
  } = options;

  const body = await renderToString(content);

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8"/>
  <title>${title}</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${head}
  <script type="module" src="${moduleScript}"></script>
  <style>
    @font-face {
      font-family: "et-book";
      src: url("${fontBasePath}/et-book-roman-line-figures/et-book-roman-line-figures.woff") format("woff");
      font-weight: normal; font-style: normal; font-display: swap;
    }
    body { margin: 0; padding: 0; background-color: #fffff8; }
    /* Keep not-yet-upgraded elements from flashing; DSD content stays visible. */
    tufte-article:not(:defined) > *,
    tufte-paragraph:not(:defined) > * { visibility: hidden; }
  </style>
</head>
<body>
  ${body}
</body>
</html>`;
}

/**
 * Convenience wrapper: wrap article body content in a `<tufte-article>`.
 */
export function createArticle(articleContent: TemplateResult): TemplateResult {
  return html`<tufte-article>${articleContent}</tufte-article>`;
}
