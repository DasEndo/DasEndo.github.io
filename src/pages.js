import MainMenu from './components/MainMenu.vue';
import AboutView from './views/AboutView.vue';
import ProjectsView from './views/ProjectsView.vue';
import ProjectView from './views/ProjectView.vue';
import SkillsView from './views/SkillsView.vue';
import ContactView from './views/ContactView.vue';
import ImprintView from './views/ImprintView.vue';
import PrivacyView from './views/PrivacyView.vue';
import NotFoundView from './views/NotFoundView.vue';
import { defaultLocale, localize, locales } from './i18n.js';
import { messages } from './content/messages.js';
import { profile } from './content/profile.js';
import { publishedProjects } from './content/projects.js';
import { localizedPath } from './paths.js';

// One registry controls Vue routes, menu entries, and the generated HTML pages.
// Every section exists once per language, under /de/… and /en/… with translated slugs (see paths.js).
const sections = [
  { page: 'menu', component: MainMenu },
  { page: 'projects', component: ProjectsView, menu: true },
  { page: 'about', component: AboutView, menu: true },
  { page: 'skills', component: SkillsView, menu: true },
  { page: 'contact', component: ContactView, menu: true },
  { page: 'legal', component: ImprintView },
  { page: 'privacy', component: PrivacyView },
];

const title = label => `${label} – ${profile.name}`;
const alternatesFor = (page, project) => Object.fromEntries(locales.map(locale => [locale, localizedPath(page, locale, project)]));

export const pages = [
  ...locales.flatMap(locale => sections.map(section => ({
    name: `${section.page}-${locale}`,
    page: section.page,
    locale,
    path: localizedPath(section.page, locale),
    label: messages[locale].nav[section.page],
    title: section.page === 'menu' ? messages[locale].meta.siteTitle : title(messages[locale].nav[section.page]),
    description: messages[locale].meta.description,
    alternates: alternatesFor(section.page),
    component: section.component,
    menu: Boolean(section.menu),
  }))),
  ...locales.flatMap(locale => publishedProjects.map(project => ({
    name: `project-${project.slug}-${locale}`,
    page: 'project',
    project: project.slug,
    parent: localizedPath('projects', locale),
    locale,
    path: localizedPath('project', locale, project.slug),
    title: title(project.title),
    description: localize(project.summary, locale),
    image: project.cover,
    alternates: alternatesFor('project', project.slug),
    component: ProjectView,
  }))),
  // The not-found page is bilingual, since GitHub Pages serves one file for every missing URL.
  { name: 'notfound', page: 'notfound', locale: defaultLocale, path: '/404.html', title: '404 – Jamie Scheer', description: messages[defaultLocale].meta.description, component: NotFoundView, noindex: true },
];
export const menuPages = locale => pages.filter(page => page.menu && page.locale === locale);
export const notFoundPage = pages.find(page => page.name === 'notfound');

// Language-neutral entry points. The visitor's language decides the destination (see build.mjs).
// The old English-only URLs stay as entry points so existing links keep working.
export const redirects = [
  { from: '/', page: 'menu' },
  { from: '/about/', page: 'about' },
  { from: '/toolbox/', page: 'skills' },
  // The skills page was called toolbox before. These keep their language.
  { from: '/de/toolbox/', page: 'skills', locale: 'de' },
  { from: '/en/toolbox/', page: 'skills', locale: 'en' },
  { from: '/contact/', page: 'contact' },
  { from: '/legal-notice/', page: 'legal' },
  { from: '/imprint/', page: 'legal' },
].map(({ locale, ...redirect }) => {
  const targets = alternatesFor(redirect.page);
  return { ...redirect, targets: locale ? Object.fromEntries(locales.map(other => [other, targets[locale]])) : targets };
});
