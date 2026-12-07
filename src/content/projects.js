// Portfolio projects, newest first. Each published project gets an overview card and a detail page per language.
//
// Text fields may be plain (same in both languages) or { de: '…', en: '…' }.
// Put images in public/projects/<slug>/ and reference them as '/projects/<slug>/file.jpg'.
//
//   slug         URL segment, lowercase with dashes. Changing it later breaks shared links.
//   draft        true: visible only in the development server (pnpm dev), never in the published site.
//   title        Project name.
//   year, role   Shown on the card and the detail page.
//   skills       Skills used in the project, spelled exactly as in skills.js. Shown on the card and the
//                detail page, and the skills page links this project from each of them.
//   cover        16:9 image for the card and link previews.
//   summary      One or two sentences for the card.
//   description  Paragraphs for the detail page.
//   facts        Optional extra rows, e.g. team size or platform: [{ label, value }].
//   media        Images and YouTube videos, shown in this order:
//                  { type: 'image', src, alt }
//                  { type: 'youtube', id: '<video id from the URL>', title, poster? }
//   links        Optional. Leave out for projects without downloads or links.
//                  { type: 'download', url, label, note? }  highlighted button (itch.io, GitHub release, cloud link, …)
//                  { type: 'link', url, label }             secondary link (store page, repository, …)
export const projects = [
  {
    slug: 'example-project',
    draft: true,
    title: 'Example Project',
    year: 2026,
    role: { de: 'Solo-Entwicklung', en: 'Solo developer' },
    skills: ['Unity', 'C#'],
    cover: '/projects/example-project/cover.svg',
    summary: {
      de: 'Platzhalter-Projekt, das zeigt, wie Karte und Detailseite aussehen. Ersetze es durch ein echtes Projekt.',
      en: 'Placeholder project that shows the card and detail page. Replace it with a real project.',
    },
    description: {
      de: [
        'Hier steht, worum es im Projekt geht: Idee, Genre und was es besonders macht.',
        'Danach ein Absatz zu deinem Beitrag: welche Systeme du gebaut hast, welche Probleme du gelöst hast und was du dabei gelernt hast.',
      ],
      en: [
        'Describe what the project is about: the idea, the genre and what makes it stand out.',
        'Follow with a paragraph about your contribution: which systems you built, which problems you solved and what you learned.',
      ],
    },
    facts: [
      { label: { de: 'Team', en: 'Team' }, value: { de: '1 Person', en: '1 person' } },
      { label: { de: 'Plattform', en: 'Platform' }, value: 'Windows' },
    ],
    media: [
      { type: 'youtube', id: 'VIDEO_ID', title: 'Example Project – Trailer' },
      { type: 'image', src: '/projects/example-project/screenshot-1.svg', alt: { de: 'Screenshot 1', en: 'Screenshot 1' } },
      { type: 'image', src: '/projects/example-project/screenshot-2.svg', alt: { de: 'Screenshot 2', en: 'Screenshot 2' } },
    ],
    links: [
      { type: 'download', url: 'https://example.com/download', label: { de: 'Download für Windows', en: 'Download for Windows' }, note: '.zip · 120 MB' },
      { type: 'link', url: 'https://example.com', label: 'itch.io' },
    ],
  },
];

const showDrafts = Boolean(import.meta.env?.DEV);
export const publishedProjects = projects.filter(project => showDrafts || !project.draft);
