// Skills page content, grouped by area. Text fields may be plain or { de: '…', en: '…' }.
//
//   primary   true: always visible. Other areas sit behind a "more" toggle.
//   level     'experienced' (used a lot, comfortable with it) or 'basics' (know my way around).
//
// Skill names that match a project's tags link that project on the skills page.
export const skillAreas = [
  {
    id: 'game-development',
    primary: true,
    title: 'Game Development',
    summary: {
      de: 'Engines und Sprachen, mit denen ich Spiele baue.',
      en: 'Engines and languages I build games with.',
    },
    skills: [
      { name: 'Unity', level: 'experienced' },
      { name: 'Unreal Engine', level: 'experienced' },
      { name: 'C#', level: 'experienced' },
      { name: 'C++', level: 'experienced' },
    ],
  },
  {
    id: 'workflow',
    primary: true,
    title: 'Workflow',
    summary: {
      de: 'Entwicklungsumgebungen, Versionsverwaltung und Planung.',
      en: 'Development environments, version control and planning.',
    },
    skills: [
      { name: 'Rider', level: 'experienced' },
      { name: 'Git', level: 'experienced' },
      { name: 'GitButler', level: 'experienced' },
      { name: 'Miro', level: 'experienced' },
      { name: 'Trello', level: 'experienced' },
      { name: 'IntelliJ IDEA', level: 'basics' },
      { name: 'Visual Studio Code', level: 'basics' },
      { name: 'Milanote', level: 'basics' },
    ],
  },
  {
    id: 'web',
    title: 'Web',
    summary: {
      de: 'Sprachen und Frameworks, mit denen ich Webseiten baue.',
      en: 'Languages and frameworks I build websites with.',
    },
    skills: [
      { name: 'HTML & CSS', level: 'basics' },
      { name: 'PHP', level: 'basics' },
      { name: 'JavaScript', level: 'basics' },
      { name: 'Vue.js', level: 'basics' },
    ],
  },
  {
    id: 'languages',
    title: { de: 'Weitere Programmiersprachen', en: 'Other programming languages' },
    summary: {
      de: 'Sprachen, die ich außerhalb von Spielen und Web genutzt habe.',
      en: 'Languages I have used outside of games and the web.',
    },
    skills: [
      { name: 'Java', level: 'basics' },
      { name: 'Kotlin', level: 'basics' },
      { name: 'Python', level: 'basics' },
    ],
  },
  {
    id: 'media',
    title: { de: 'Grafik, Video & 3D', en: 'Graphics, video & 3D' },
    summary: {
      de: 'Programme, mit denen ich Grafiken, Videos und 3D-Modelle erstelle.',
      en: 'Software I create graphics, videos and 3D models with.',
    },
    skills: [
      { name: 'Photoshop', level: 'experienced' },
      { name: 'Premiere Pro', level: 'experienced' },
      { name: 'After Effects', level: 'basics' },
      { name: 'Blender', level: 'basics' },
      { name: 'Aseprite', level: 'basics' },
    ],
  },
];
