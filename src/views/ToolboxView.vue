<script setup>
import { computed } from 'vue';
import ContentPanel from '../components/ContentPanel.vue';
import { profile } from '../content/profile.js';
import { useI18n } from '../i18n.js';

const { t } = useI18n();
const columns = computed(() => [
  { label: t.value.toolbox.programs, tools: profile.toolbox.filter(tool => tool.kind === 'program') },
  { label: t.value.toolbox.languages, tools: profile.toolbox.filter(tool => tool.kind !== 'program') },
]);
</script>

<template>
  <ContentPanel :title="t.toolbox.title">
    <p class="panel-intro">{{ t.toolbox.intro }}</p>
    <div class="tool-columns">
      <div v-for="column in columns" :key="column.label">
        <h2 class="section-label">{{ column.label }}</h2>
        <ul class="tool-list">
          <li v-for="tool in column.tools" :key="tool.name" :class="{ 'is-primary': tool.primary }">{{ tool.name }}</li>
        </ul>
      </div>
    </div>
  </ContentPanel>
</template>

<style scoped>
.tool-columns { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px; margin-top: 28px; max-width: 490px; }
.tool-list { display: grid; grid-auto-rows: minmax(33px, auto); align-content: start; gap: 7px; list-style: none; margin: 0; padding: 0; }
.tool-list li { display: flex; align-items: center; min-width: 0; color: var(--muted); font-size: 14px; line-height: 1.8; overflow-wrap: anywhere; }
.tool-list .is-primary { color: var(--text); font-size: 18px; }
.tool-list .is-primary::before { content: ""; width: 5px; height: 5px; margin-right: 10px; border-radius: 50%; background: var(--accent-ink); flex: none; }
</style>
