# Jamie Scheer – portfolio

The source for [jamiescheer.de](https://jamiescheer.de/), my portfolio as a game developer. A minimal dark design with one blue accent, a game-inspired main menu, and a calm animated background.

The site introduces me, my projects, my development toolbox, and ways to get in touch, in German and English.

## Built with

- Vue and Vue Router for components and navigation.
- Vite and a small build-time renderer that generates HTML for every page in both languages.
- GitHub Pages for static hosting, deployed through GitHub Actions.

Direct links and page refreshes work without hash URLs or a server-side application. Content and links remain readable without JavaScript. Client-side navigation adds transitions, keyboard controls, an image lightbox, and contact copying. The background can be paused and respects reduced-motion preferences.

## Languages

Every page exists under `/de/…` and `/en/…` with translated slugs (`src/paths.js`). The switch in the header links to the same page in the other language and remembers the choice. Language-neutral URLs such as `/` and the old `/about/` pick the stored choice or the browser language, and fall back to German without JavaScript.

Interface text and page copy live in `src/content/messages.js`. Content files accept either a plain value or `{ de, en }`.

## Adding a project

1. Put the images in `public/projects/<slug>/`. A 16:9 cover works best.
2. Add an entry to `src/content/projects.js`; the comment at the top lists every field.
3. Videos: upload to YouTube (unlisted works) and add `{ type: 'youtube', id }`. Nothing loads from YouTube until a visitor presses play.
4. Downloads are optional per project. Link to where the file lives: itch.io, a release in a public downloads-only GitHub repository (no source code needed, files up to 2 GB), or a cloud share link. Keep large builds out of this repository.

Projects marked `draft: true` appear only in `pnpm dev`.

## Local development

Requires **Node.js 24** and **pnpm 11.25.0**.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

The development server runs at <http://127.0.0.1:5173/>.

To build, verify, and preview the static output:

```sh
pnpm test
pnpm build
pnpm test:static
pnpm preview
```

The production preview runs at <http://127.0.0.1:4173/>. It serves the generated files with real 404 responses, unlike the development server's fallback routing. Run a new build to preview source changes.

## Project structure

```text
src/
  components/       Shared interface components
  content/          Profile, toolbox, contact, and legal-notice content
  views/            Page components
  styles/           Shared theme and responsive layout
  pages.js          Routes and main-menu entries
  metadata.js       Production origin and page metadata
  application.js    Shared client and rendering setup
  entry-server.js   Build-time rendering entry
public/             Static assets
tools/              Build and static preview scripts
tests/              Navigation and generated-site checks
.github/workflows/  GitHub Pages deployment
```

Page content is maintained in `src/content/`. Routes and menu entries are defined in `src/pages.js`; the production origin is configured in `src/metadata.js`.

`node_modules/`, `dist/`, and `.prerender/` are generated locally and excluded from Git. Source files, tests, build tools, the deployment workflow, and `pnpm-lock.yaml` are versioned so the site can be built reproducibly from a fresh checkout.

## Deployment

The [Pages workflow](.github/workflows/pages.yml) installs locked dependencies, runs the checks, generates the static site, and deploys `dist/`. It runs on pushes to `main` and can also be started manually.

The repository uses **GitHub Actions** as its Pages deployment source. Each public route has its own HTML file; unknown URLs use the bilingual `404.html`.

The custom domain `jamiescheer.de` is set under **Settings → Pages → Custom domain**. With Actions deployments, no `CNAME` file is needed.
