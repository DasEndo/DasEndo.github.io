<script setup>
import ContentPanel from '../components/ContentPanel.vue';
import { useI18n } from '../i18n.js';
import privacyPolicy from '../content/privacy.de.html?raw';

const { locale, t } = useI18n();
</script>

<!-- The legally binding text exists in German only; the English page summarizes it and shows the German original. -->
<template>
  <ContentPanel :title="locale === 'de' ? 'Datenschutzerklärung.' : 'Privacy policy.'" wide reading>
    <div v-if="locale === 'en'" class="prose privacy-summary">
      <p>The binding privacy policy is available in German and follows below. In short:</p>
      <ul>
        <li>This website sets no cookies and uses no analytics or tracking.</li>
        <li>It is hosted on GitHub Pages (GitHub, Inc., USA), which processes visitors' IP addresses to deliver the site and for security.</li>
        <li>Your language choice is stored only in your browser's local storage.</li>
        <li>Embedded YouTube videos load only after you press play; from then on, Google processes your data.</li>
        <li>If you contact me by email or Discord, I use your message only to reply.</li>
      </ul>
      <p>Questions about your data: <a href="mailto:contact@jamiescheer.de" data-nav>contact@jamiescheer.de</a>.</p>
    </div>
    <!-- Static text from src/content; contains no user input. -->
    <div class="prose legal-copy privacy-policy" lang="de" v-html="privacyPolicy"></div>
  </ContentPanel>
</template>

<style scoped>
.privacy-summary { margin-bottom: 40px; padding-bottom: 12px; border-bottom: 1px solid var(--line); }
.privacy-summary ul { margin: 0 0 20px; padding-left: 20px; }
.privacy-summary a { text-decoration: underline; text-decoration-color: var(--line-strong); text-underline-offset: 4px; transition: color .18s, text-decoration-color .18s; }
.privacy-summary a:hover, .privacy-summary a:focus-visible { color: #fff; text-decoration-color: var(--accent-ink); }
.privacy-policy { max-width: 760px; font-size: 15px; overflow-wrap: anywhere; }
.privacy-policy :deep(h2) { scroll-margin-top: 24px; font-size: 19px; margin-top: 44px; }
.privacy-policy :deep(h3) { margin: 24px 0 8px; font-size: 15px; font-weight: 500; color: var(--text); }
.privacy-policy :deep(ul) { margin: 0 0 20px; padding-left: 20px; }
.privacy-policy :deep(li) { margin-bottom: 8px; }
.privacy-policy :deep(strong) { color: var(--text); font-weight: 550; }
.privacy-policy :deep(.index) { columns: 2; column-gap: 32px; padding-left: 18px; }
.privacy-policy :deep(.seal) { margin-top: 40px; font-size: 12px; color: var(--muted); }
@media (max-width: 600px) { .privacy-policy :deep(.index) { columns: 1; } }
</style>
