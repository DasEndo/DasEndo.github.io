<script setup>
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import { useI18n } from '../i18n.js';

defineProps({ area: { type: Object, required: true } });
const { t } = useI18n();

// Skills used in projects open a small list of those projects: on hover, on keyboard focus, or on tap.
const openSkill = ref(null);
const toggle = name => { openSkill.value = openSkill.value === name ? null : name; };
function onFocusIn(event, name) {
  if (event.target.matches(':focus-visible')) openSkill.value = name;
}
function onFocusOut(event, name) {
  if (!event.currentTarget.contains(event.relatedTarget) && openSkill.value === name) openSkill.value = null;
}
const popoverId = name => `skill-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-projects`;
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
            <li
              v-for="skill in row.skills"
              :key="skill.name"
              :class="{ 'has-projects': skill.projects.length, 'is-open': openSkill === skill.name }"
              @focusin="skill.projects.length && onFocusIn($event, skill.name)"
              @focusout="onFocusOut($event, skill.name)"
            >
              <template v-if="skill.projects.length">
                <button type="button" class="skill-name" data-nav :aria-expanded="openSkill === skill.name" :aria-controls="popoverId(skill.name)" @click="toggle(skill.name)">
                  <span class="skill-label">{{ skill.name }}</span><span class="skill-count" aria-hidden="true">{{ skill.projects.length }}</span>
                </button>
                <div :id="popoverId(skill.name)" class="skill-popover">
                  <div class="skill-popover-box">
                    <p class="skill-popover-label">{{ t.skills.usedIn }}</p>
                    <ul>
                      <li v-for="project in skill.projects" :key="project.slug">
                        <RouterLink :to="project.to" data-nav>{{ project.title }}</RouterLink>
                      </li>
                    </ul>
                  </div>
                </div>
              </template>
              <template v-else>{{ skill.name }}</template>
            </li>
          </ul>
        </dd>
      </div>
    </dl>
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
.skill-list > li { position: relative; display: inline-flex; align-items: center; line-height: 1.8; }
.skill-list > li::before { content: ""; width: 5px; height: 5px; margin-right: 9px; border-radius: 50%; box-sizing: border-box; flex: none; }
.is-experienced .skill-list > li { color: var(--text); font-size: 16px; }
.is-experienced .skill-list > li::before { background: var(--accent-ink); }
.is-basics .skill-list > li { color: var(--text-soft); font-size: 14px; }
.is-basics .skill-list > li::before { border: 1px solid var(--muted); }

.skill-name { padding: 0; border: 0; background: none; color: inherit; font: inherit; line-height: inherit; cursor: pointer; transition: color .2s; }
.skill-label { text-decoration: underline dotted; text-decoration-color: var(--line-strong); text-underline-offset: 5px; transition: text-decoration-color .2s; }
.skill-count { margin-left: 5px; color: var(--accent-ink); font: 10px var(--mono); vertical-align: super; }
.has-projects:hover .skill-name, .is-open .skill-name { color: #fff; }
.has-projects:hover .skill-label, .is-open .skill-label { text-decoration-color: var(--accent-ink); }

.skill-popover { position: absolute; top: 100%; left: 2px; z-index: 5; display: none; min-width: 200px; padding-top: 6px; }
.has-projects:hover .skill-popover, .is-open .skill-popover { display: block; }
.skill-popover-box { padding: 12px 14px; border: 1px solid var(--line-strong); border-radius: var(--radius); background: rgb(12 14 21 / .96); box-shadow: 0 18px 40px rgb(0 0 0 / .45); backdrop-filter: blur(8px); }
.skill-popover-label { margin: 0 0 6px; color: var(--muted); font: 10px var(--mono); letter-spacing: 1.2px; text-transform: uppercase; }
.skill-popover ul { display: grid; gap: 2px; list-style: none; margin: 0; padding: 0; }
.skill-popover a { color: var(--text-soft); font-size: 14px; line-height: 1.8; text-decoration: none; transition: color .2s; }
.skill-popover a::before { content: "→ "; color: var(--muted); transition: color .2s; }
.skill-popover a:hover, .skill-popover a:focus-visible { color: #fff; }
.skill-popover a:hover::before, .skill-popover a:focus-visible::before { color: var(--accent-ink); }

@media (max-width: 560px) {
  .skill-levels > div { grid-template-columns: 1fr; gap: 6px; }
}
</style>
