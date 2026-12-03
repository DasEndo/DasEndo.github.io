import { createApp, createSSRApp } from 'vue';
import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router';
import App from './App.vue';
import { notFoundPage, pages, redirects } from './pages.js';
import { getPageMetadata } from './metadata.js';
import { preferredLocale } from './i18n.js';

export async function createApplication(path) {
  const isServer = typeof window === 'undefined';
  const router = createRouter({
    history: isServer ? createMemoryHistory() : createWebHistory(import.meta.env.BASE_URL),
    sensitive: true,
    routes: [
      ...pages.map(page => ({ path: page.path, name: page.name, component: page.component, meta: getPageMetadata(page) })),
      // Language-neutral URLs open the visitor's language; the server render uses the default language.
      ...redirects.map(({ from, targets }) => ({ path: from, redirect: () => targets[preferredLocale()] })),
      // These files already exist in dist; normalize their URLs without emitting redirects over them.
      ...pages.filter(page => page.path.endsWith('/')).map(page => ({ path: `${page.path}index.html`, redirect: page.path })),
      { path: '/:pathMatch(.*)*', name: 'missing', component: notFoundPage.component, meta: getPageMetadata(notFoundPage) },
    ],
    scrollBehavior(to, from, savedPosition) {
      if (savedPosition) return savedPosition;
      if (!to.hash) return { top: 0 };
      // Anchors on another page exist only after the screen transition has finished.
      if (to.path === from.path) return { el: to.hash, top: 24 };
      return new Promise(resolve => setTimeout(() => resolve({ el: to.hash, top: 24 }), 400));
    },
  });
  // Production hydrates the generated HTML; Vite development starts with an empty entry.
  const hasStaticContent = isServer || document.getElementById('app').childElementCount > 0;
  const app = hasStaticContent ? createSSRApp(App) : createApp(App);
  app.use(router);
  if (isServer) await router.push(path);
  await router.isReady();
  return { app, router };
}
