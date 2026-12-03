<script setup>
import ContentPanel from '../components/ContentPanel.vue';
import ContactMethod from '../components/ContactMethod.vue';
import { contactMethods } from '../content/contact.js';
import { useI18n } from '../i18n.js';

const { t } = useI18n();
</script>

<template>
  <ContentPanel :title="t.contact.title">
    <p class="panel-intro">{{ t.contact.intro }}</p>
    <ul class="contact-methods">
      <ContactMethod v-for="method in contactMethods" :key="method.id" :method="method" />
    </ul>
  </ContentPanel>
</template>

<style scoped>
.contact-methods { display: grid; grid-auto-rows: 1fr; list-style: none; margin: 32px 0 0; padding: 0; width: 100%; }
</style>
