/**
 * et-book @font-face injection.
 *
 * `@font-face` is document-scoped: declaring it inside every component's shadow
 * root (as the original port did) forces the browser to re-parse the four font
 * families for every element instance. Instead we inject the rules **once** into
 * the document, and components simply reference the `et-book` family by name.
 *
 * Font files are resolved relative to `basePath` (default `"et-book"`, matching
 * the directory shipped in this package). Point it elsewhere if you host the
 * fonts under a different path:
 *
 * ```ts
 * import { ensureFontFaces } from 'tufte-web-components/fonts';
 * ensureFontFaces('/assets/et-book');
 * ```
 */
const STYLE_ID = 'tufte-et-book-fonts';

function fontFaceCss(basePath: string): string {
  const face = (
    family: string,
    dir: string,
    file: string,
    weight: string,
    style: string
  ) => `
  @font-face {
    font-family: "${family}";
    src: url("${basePath}/${dir}/${file}.eot");
    src: url("${basePath}/${dir}/${file}.eot?#iefix") format("embedded-opentype"),
         url("${basePath}/${dir}/${file}.woff") format("woff"),
         url("${basePath}/${dir}/${file}.ttf") format("truetype"),
         url("${basePath}/${dir}/${file}.svg#etbookromanosf") format("svg");
    font-weight: ${weight};
    font-style: ${style};
    font-display: swap;
  }`;

  return [
    face('et-book', 'et-book-roman-line-figures', 'et-book-roman-line-figures', 'normal', 'normal'),
    face('et-book', 'et-book-display-italic-old-style-figures', 'et-book-display-italic-old-style-figures', 'normal', 'italic'),
    face('et-book', 'et-book-bold-line-figures', 'et-book-bold-line-figures', 'bold', 'normal'),
    face('et-book-roman-old-style', 'et-book-roman-old-style-figures', 'et-book-roman-old-style-figures', 'normal', 'normal'),
  ].join('\n');
}

/**
 * Inject the et-book `@font-face` rules into the document head exactly once.
 * Safe to call repeatedly and safe to call in non-DOM (SSR) environments, where
 * it is a no-op.
 *
 * @param basePath - URL prefix for the font files. Defaults to `"et-book"`.
 */
export function ensureFontFaces(basePath = 'et-book'): void {
  if (typeof document === 'undefined') return;
  if (document.getElementById(STYLE_ID)) return;

  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = fontFaceCss(basePath);
  document.head.appendChild(style);
}
