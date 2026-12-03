// One origin and metadata rule for both generated HTML and client navigation.
export const siteOrigin = 'https://jamiescheer.de';
const ogLocales = { de: 'de_DE', en: 'en_US' };
const absolute = path => new URL(path, siteOrigin).href;

export function getPageMetadata(page) {
  return {
    page: page.page,
    project: page.project ?? null,
    parent: page.parent ?? null,
    locale: page.locale,
    title: page.title,
    description: page.description,
    canonical: page.noindex ? null : absolute(page.path),
    alternates: page.noindex || !page.alternates ? null : Object.fromEntries(Object.entries(page.alternates).map(([locale, path]) => [locale, absolute(path)])),
    image: page.image ? absolute(page.image) : null,
    noindex: Boolean(page.noindex),
  };
}

// Head elements that change per page. The build writes them as HTML; the client replaces them on navigation.
export function headTags(meta) {
  const tags = [{ tag: 'meta', attrs: { name: 'description', content: meta.description } }];
  if (meta.noindex) return [...tags, { tag: 'meta', attrs: { name: 'robots', content: 'noindex' } }];
  tags.push({ tag: 'link', attrs: { rel: 'canonical', href: meta.canonical } });
  for (const [locale, href] of Object.entries(meta.alternates ?? {})) tags.push({ tag: 'link', attrs: { rel: 'alternate', hreflang: locale, href } });
  if (meta.alternates) tags.push({ tag: 'link', attrs: { rel: 'alternate', hreflang: 'x-default', href: absolute('/') } });
  tags.push(
    { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
    { tag: 'meta', attrs: { property: 'og:title', content: meta.title } },
    { tag: 'meta', attrs: { property: 'og:description', content: meta.description } },
    { tag: 'meta', attrs: { property: 'og:url', content: meta.canonical } },
    { tag: 'meta', attrs: { property: 'og:locale', content: ogLocales[meta.locale] } },
  );
  if (meta.image) {
    tags.push(
      { tag: 'meta', attrs: { property: 'og:image', content: meta.image } },
      { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
    );
  }
  return tags;
}

const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
export const escapeHtml = escape;
export function renderHeadTags(tags) {
  return tags.map(({ tag, attrs }) => `<${tag} data-head ${Object.entries(attrs).map(([key, value]) => `${key}="${escape(value)}"`).join(' ')}>`).join('\n    ');
}
