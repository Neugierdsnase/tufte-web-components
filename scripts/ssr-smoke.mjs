// Smoke test for the built SSR entry: proves renderToString emits real
// Declarative Shadow DOM markup (not "[object Object]").
import { html } from 'lit';
import { renderToString, createArticle } from '../dist/ssr.js';

const markup = await renderToString(
  createArticle(html`<h1>Hello</h1><section><tufte-paragraph>Body</tufte-paragraph></section>`)
);

const ok =
  markup.includes('<template') &&
  markup.includes('shadowroot') && // shadowrootmode="open"
  markup.includes('Hello') &&
  markup.includes('Body') &&
  !markup.includes('[object Object]');

console.log(markup.slice(0, 400));
console.log('\nSSR smoke:', ok ? 'PASS' : 'FAIL');
process.exit(ok ? 0 : 1);
