// URL slugs per language. Kept apart from pages.js so views can build links without importing every page.
export const slugs = {
  menu: { de: '', en: '' },
  projects: { de: 'projekte/', en: 'projects/' },
  about: { de: 'ueber-mich/', en: 'about/' },
  skills: { de: 'faehigkeiten/', en: 'skills/' },
  contact: { de: 'kontakt/', en: 'contact/' },
  legal: { de: 'impressum/', en: 'legal-notice/' },
  privacy: { de: 'datenschutz/', en: 'privacy/' },
};

export function localizedPath(page, locale, project) {
  if (page === 'project') return `${localizedPath('projects', locale)}${project}/`;
  return `/${locale}/${slugs[page][locale]}`;
}
