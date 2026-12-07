<script setup>
import { RouterLink } from 'vue-router';
import ContentPanel from '../components/ContentPanel.vue';
import { localizedPath } from '../paths.js';
</script>

<!-- One file serves every missing URL, so this page speaks both languages. -->
<template>
  <ContentPanel title="404." :back="{ to: localizedPath('menu', 'de'), label: '← Hauptmenü' }">
    <p class="error-code">Seite nicht gefunden · Page not found</p>
    <div class="prose">
      <p>Diese Seite gibt es nicht oder sie ist umgezogen.</p>
      <p lang="en">This page doesn't exist, or it has moved.</p>
    </div>
    <nav class="inline-links" aria-label="Hauptmenü · Main menu">
      <RouterLink :to="localizedPath('menu', 'de')" hreflang="de" data-nav>Zum Hauptmenü <span aria-hidden="true">→</span></RouterLink>
      <RouterLink :to="localizedPath('menu', 'en')" hreflang="en" lang="en" data-nav>Main menu <span aria-hidden="true">→</span></RouterLink>
    </nav>
  </ContentPanel>
</template>
