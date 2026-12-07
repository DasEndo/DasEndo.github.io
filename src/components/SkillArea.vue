<script setup>
import { RouterLink } from 'vue-router';
import { useI18n } from '../i18n.js';

defineProps({ area: { type: Object, required: true } });
const { t } = useI18n();
</script>

<template>
  <section class="skill-area" :class="{ 'is-primary': area.primary }" :aria-labelledby="`skills-${area.id}`">
    <h2 :id="`skills-${area.id}`">{{ area.title }}</h2>
    <p class="skill-summary">{{ area.summary }}</p>
    <dl class="skill-levels">
      <div v-for="row in area.levels" :key="row.level" :class="`is-${row.level}`">
        <dt>{{ row.label }}</dt>
        <dd>
          <ul class="skill-list">
            <li v-for="skill in row.skills" :key="skill.name">{{ skill.name }}</li>
          </ul>
        </dd>
      </div>
    </dl>
    <p v-if="area.projects.length" class="skill-projects">
      {{ t.skills.usedIn }}:
      <template v-for="(project, index) in area.projects" :key="project.slug">
        <RouterLink :to="project.to" data-nav>{{ project.title }}</RouterLink><template v-if="index < area.projects.length - 1">, </template>
      </template>
    </p>
  </section>
</template>

<style scoped>
.skill-area { padding: 26px 0 24px; border-top: 1px solid var(--line); }
.skill-area h2 { margin: 0 0 6px; color: var(--text); font-size: 18px; font-weight: 500; letter-spacing: -.01em; }
.skill-area.is-primary h2 { font-size: 22px; }
.skill-summary { margin: 0 0 18px; color: var(--muted); font-size: 14px; line-height: 1.7; }

.skill-levels { display: grid; gap: 10px; margin: 0; }
.skill-levels > div { display: grid; grid-template-columns: 124px minmax(0, 1fr); gap: 16px; align-items: baseline; }
.skill-levels dt { font-family: var(--mono); font-size: 11px; letter-spacing: 1.2px; text-transform: uppercase; color: var(--muted); }
.skill-levels dd { margin: 0; }
.skill-list { display: flex; flex-wrap: wrap; gap: 4px 20px; list-style: none; margin: 0; padding: 0; }
.skill-list li { display: inline-flex; align-items: center; line-height: 1.8; }
.skill-list li::before { content: ""; width: 5px; height: 5px; margin-right: 9px; border-radius: 50%; box-sizing: border-box; flex: none; }
.is-experienced .skill-list li { color: var(--text); font-size: 16px; }
.is-experienced .skill-list li::before { background: var(--accent-ink); }
.is-basics .skill-list li { color: var(--text-soft); font-size: 14px; }
.is-basics .skill-list li::before { border: 1px solid var(--muted); }

.skill-projects { margin: 16px 0 0; color: var(--muted); font-size: 13px; }
.skill-projects a { color: var(--text-soft); text-decoration: underline; text-decoration-color: var(--line-strong); text-underline-offset: 4px; transition: color .2s, text-decoration-color .2s; }
.skill-projects a:hover, .skill-projects a:focus-visible { color: #fff; text-decoration-color: var(--accent-ink); }

@media (max-width: 560px) {
  .skill-levels > div { grid-template-columns: 1fr; gap: 6px; }
}
</style>
