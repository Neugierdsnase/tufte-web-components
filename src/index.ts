/**
 * Tufte Web Components
 *
 * Framework-agnostic Lit web components implementing Edward Tufte's typography.
 * Importing this module registers every custom element as a side effect.
 *
 * Server-side rendering helpers live in the separate `tufte-web-components/ssr`
 * entry so this client bundle never pulls in the SSR runtime.
 *
 * @module tufte-web-components
 */

export { TufteArticle } from './tufte-article.js';
export { TufteParagraph } from './tufte-paragraph.js';
export { TufteSidenote } from './tufte-sidenote.js';
export { TufteMarginnote } from './tufte-marginnote.js';
export { TufteEpigraph } from './tufte-epigraph.js';
export { TufteFigure } from './tufte-figure.js';
export { TufteNewthought } from './tufte-newthought.js';

export { ensureFontFaces } from './fonts.js';
