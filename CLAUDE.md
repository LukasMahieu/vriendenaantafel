# CLAUDE.md

Website for **Aan Tafel / Vrienden aan Tafel** (a culinary business in Mechelen: private chef, dinners and workshops in the "neon" kitchen studio, catering). All content is in Dutch.

## Stack & deploy

- **Gatsby 5** static site with React 18, Tailwind CSS 3 (via `gatsby-plugin-postcss`), `react-helmet` for SEO.
- **Decap CMS** (formerly Netlify CMS) at `/admin`, using the GitHub backend on `LukasMahieu/vriendenaantafel`, branch **`master`**. Edits made in the CMS are committed straight to `master` (the "Update … Content" commits), so **pull before you start working**.
- **Netlify** builds on push to `master` (`npm run build` → `public/`). Config is in `netlify.toml`: Node 22, security headers/CSP (allows YouCanBook.me frames), and a 301 redirect from `vriendenaantafel.be` to `komaantafel.be`.
- The CMS page is a plain static file, `static/admin/index.html`. It loads the standalone `decap-cms` bundle from unpkg, **pinned to an exact version with an SRI hash** (the upgrade recipe is in the file). It is deliberately *not* bundled via `gatsby-plugin-decap-cms`/`decap-cms-app`: Decap ≥3.7 is compiled against React 19, which crashes against this site's React 18.

## Commands

```bash
npm ci               # install deps (lockfile: package-lock.json)
npm run develop      # dev server at http://localhost:8000 (CMS: /admin, GraphiQL: /___graphql)
npm run build        # production build into public/
npm run serve        # serve the production build at http://localhost:9000
npm run clean        # clear .cache/ and public/ (do this when GraphQL/image results look stale)
npm run format       # prettier
```

There are no tests. To verify a change, run `npm run build`. A clean build prints `ERROR UNKNOWN` next to a `punycode` DeprecationWarning; that is harmless noise from Node 22. `.eslintrc` extends `airbnb`/`prettier` configs that aren't installed, so linting does not currently work.

## Layout

```
gatsby-config.js        siteMetadata (title, siteUrl, OG image) + plugins
static/admin/           Decap CMS: config.yml (collections schema) + index.html (pinned decap-cms from unpkg + SRI)
static/favicon.png
src/pages/              one file per route (file-based routing)
  index.js              home: HeroBanner → ActivityIconsSimple → AboutSection → NewsSection → ContactSection
  vrienden-aan-tafel.js, aan-tafel-in-neon.js, workshops-in-neon.js, catering-op-maat.js
                        activity pages: each reads its own markdown file and renders fixed sections
  privacy.js, 404.js
src/components/
  layout/Layout.js      wraps pages; header is fixed on subpages; on home (isHomePage) index.js renders a sticky header that appears once #activities scrolls into view
  layout/Header.js, layout/Footer.js (footer contact details are hardcoded)
  SEO.js                Helmet meta/OG tags, defaults from siteMetadata
  StyledMarkdown.js     react-markdown with site styling; use it for CMS markdown fields
  NewsSection.js        lists src/data/markdown/news/*.md, newest first; modal shows remark HTML (dangerouslySetInnerHTML)
  ContactSection.js     contact form, POSTs to formbold.com
  AboutSection.js, HeroBanner.js, ActivityIconsSimple.js
  Info.js, LabelText.js, Button.js, src/svg/*   unused leftovers from the starter
src/data/markdown/<collection>/*.md   CMS content (frontmatter-driven)
src/data/images/        all images (CMS media_folder); markdown refers to them as ../../images/<file>
src/styles/global.css   Tailwind layers + @font-face for Peace Sans / Glacial Indifference (src/fonts/)
tailwind.config.js      brand palette under `vat.*` (e.g. text-vat-bigtext, bg-vat-button), fonts font-vat / font-vat_smalltext
dist/output.css         legacy, not referenced anywhere
```

## How content flows

- `gatsby-source-filesystem` loads everything under `src/data/`. `gatsby-transformer-remark` turns `.md` into `MarkdownRemark` nodes, and `gatsby-transformer-sharp` turns frontmatter image paths into `childImageSharp`.
- Components query with `useStaticQuery`, usually selecting one file by `fileAbsolutePath` regex (e.g. `/aan-tafel-in-neon/aan-tafel-in-neon.md$/`). The hero banner selects by `frontmatter.slug == "banner"`.
- Most frontmatter fields hold **markdown strings** (intro, description, item1…), rendered with `<StyledMarkdown>`. Only the news body uses remark's `html`.
- **Adding or renaming a frontmatter field means changing both** `static/admin/config.yml` (so the CMS can edit it) and the page's GraphQL query. GraphQL infers the schema from the content, so querying a field that no markdown file has yet breaks the build.
- Booking calendars on the activity pages come from YouCanBook.me (`embed.ycb.me`, injected in a `useEffect`). Some booking links in news items point to Google Forms.

## Dependencies & security

- `package.json` `overrides` force patched versions of a few vulnerable transitive deps (lodash, ws, minimatch, …) within their major version. Re-check them when updating Gatsby.
- Remaining `npm audit` findings come from inside Gatsby's build/dev tooling (graphql-codegen, sharp, webpack-dev-middleware, serialize-javascript) and have no non-breaking fix. Nothing from them is shipped to visitors.
- React stays on 18 for now. Moving to React 19 means replacing `react-helmet` with Gatsby's built-in Head API first.

## Conventions

- Style with Tailwind utility classes and the `vat-*` palette. Don't hardcode colours.
- Use `gatsby-plugin-image` (`GatsbyImage`/`StaticImage`) for images.
- User-facing text is in Dutch.
- Domain naming is mixed: siteMetadata.siteUrl is `aantafel.be`, Netlify redirects to `komaantafel.be`, and the README says `vriendenaantafel.be`. Check which one is canonical before changing SEO/URLs.
