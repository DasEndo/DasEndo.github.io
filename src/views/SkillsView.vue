<script setup>
import { computed, ref } from 'vue';
import ContentPanel from '../components/ContentPanel.vue';
import SkillArea from '../components/SkillArea.vue';
import { skillAreas } from '../content/skills.js';
import { localize, useI18n } from '../i18n.js';
import { projectsUsingSkill } from '../skillProjects.js';
import { localizedPath } from '../paths.js';

const { locale, t } = useI18n();
const levels = ['experienced', 'basics'];

const withProjects = skill => ({
  ...skill,
  projects: projectsUsingSkill(skill.name).map(project => ({ slug: project.slug, title: project.title, to: localizedPath('project', locale.value, project.slug) })),
});

const areas = computed(() => skillAreas.map(area => ({
  ...area,
  title: localize(area.title, locale.value),
  summary: localize(area.summary, locale.value),
  levels: levels
    .map(level => ({ level, label: t.value.skills[level], skills: area.skills.filter(skill => skill.level === level).map(withProjects) }))
    .filter(group => group.skills.length),
})));
const primaryAreas = computed(() => areas.value.filter(area => area.primary));
const moreAreas = computed(() => areas.value.filter(area => !area.primary));

// The expanding section clips its content while it animates. Once open, popovers of the last skills may reach past it.
const moreSettled = ref(false);
let settleTimer;
function onToggle(event) {
  clearTimeout(settleTimer);
  moreSettled.value = false;
  if (event.target.open) settleTimer = setTimeout(() => { moreSettled.value = true; }, 400);
}
</script>

<template>
  <ContentPanel :title="t.skills.title">
    <p class="panel-intro">{{ t.skills.intro }}</p>
    <div class="skill-areas">
      <SkillArea v-for="area in primaryAreas" :key="area.id" :area="area" />
    </div>
    <details v-if="moreAreas.length" class="more-skills" :class="{ 'is-settled': moreSettled }" @toggle="onToggle">
      <summary data-nav>
        <span class="more-label">{{ t.skills.more }}</span>
        <span class="more-names">{{ moreAreas.map(area => area.title).join(' · ') }}</span>
        <span class="more-icon" aria-hidden="true"></span>
      </summary>
      <SkillArea v-for="area in moreAreas" :key="area.id" :area="area" />
    </details>
  </ContentPanel>
</template>

<style scoped>
.more-skills { border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); interpolate-size: allow-keywords; }
.more-skills::details-content { height: 0; overflow: clip; transition: height .35s ease, content-visibility .35s allow-discrete; }
.more-skills[open]::details-content { height: auto; }
.more-skills.is-settled::details-content { overflow: visible; }
.more-skills summary { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 16px; align-items: center; padding: 18px 0; cursor: pointer; list-style: none; transition: color .2s; }
.more-skills summary::-webkit-details-marker { display: none; }
.more-label { font-family: var(--mono); font-size: 11px; letter-spacing: 1.2px; text-transform: uppercase; color: var(--text-soft); transition: color .2s; }
.more-names { overflow: hidden; color: var(--muted); font-size: 13px; text-overflow: ellipsis; white-space: nowrap; transition: opacity .2s; }
.more-icon { position: relative; width: 12px; height: 12px; }
.more-icon::before, .more-icon::after { content: ""; position: absolute; top: 50%; left: 0; width: 12px; height: 1px; background: var(--muted); transition: transform .25s ease, background .2s; }
.more-icon::after { transform: rotate(90deg); }
.more-skills summary:hover .more-label, .more-skills summary:focus-visible .more-label { color: #fff; }
.more-skills summary:hover .more-icon::before, .more-skills summary:hover .more-icon::after,
.more-skills summary:focus-visible .more-icon::before, .more-skills summary:focus-visible .more-icon::after { background: var(--accent-ink); }
.more-skills[open] .more-icon::after { transform: rotate(0deg); }
.more-skills[open] .more-names { opacity: 0; }
.more-skills .skill-area:first-of-type { border-top-color: transparent; padding-top: 6px; }

@media (max-width: 560px) {
  .more-names { display: none; }
  .more-skills summary { grid-template-columns: minmax(0, 1fr) auto; }
}
@media (prefers-reduced-motion: reduce) {
  .more-skills::details-content { transition: none; }
}
</style>
