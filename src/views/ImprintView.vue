<script setup>
import ContentPanel from '../components/ContentPanel.vue';
import { imprint, imprintComplete } from '../content/legal.js';
import { useI18n } from '../i18n.js';

const { t } = useI18n();
</script>

<template>
  <ContentPanel :title="t.legal.title">
    <p class="panel-intro">{{ t.legal.subtitle }}</p>
    <div v-if="imprintComplete" class="prose legal-copy">
      <h2>{{ t.legal.provider }}</h2>
      <address>{{ imprint.name }}<br><template v-for="line in imprint.address" :key="line">{{ line }}<br></template></address>
      <h2>{{ t.legal.contact }}</h2>
      <p><a :href="`mailto:${imprint.email}`" data-nav>{{ imprint.email }}</a></p>
      <p v-for="paragraph in imprint.additionalInformation" :key="paragraph">{{ paragraph }}</p>
    </div>
    <div v-else class="prose">
      <p class="draft-label">{{ t.legal.draft }}</p>
      <p>{{ t.legal.draftText }}</p>
    </div>
  </ContentPanel>
</template>
