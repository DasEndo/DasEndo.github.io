<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import ContentPanel from '../components/ContentPanel.vue';
import MediaGallery from '../components/MediaGallery.vue';
import { publishedProjects } from '../content/projects.js';
import { useI18n } from '../i18n.js';
import { localizedPath } from '../paths.js';

const route = useRoute();
const { locale, t, l } = useI18n();
const project = computed(() => publishedProjects.find(entry => entry.slug === route.meta.project));
const back = computed(() => ({ to: localizedPath('projects', locale.value), label: t.value.projects.back }));
const facts = computed(() => [
  { label: t.value.projects.year, value: project.value.year },
  { label: t.value.projects.role, value: l(project.value.role) },
  ...(project.value.facts ?? []).map(fact => ({ label: l(fact.label), value: l(fact.value) })),
  { label: t.value.projects.tools, value: project.value.skills?.join(', ') },
].filter(fact => fact.value));
const downloads = computed(() => (project.value.links ?? []).filter(link => link.type === 'download'));
const otherLinks = computed(() => (project.value.links ?? []).filter(link => link.type !== 'download'));
</script>

<template>
  <ContentPanel :title="project.title" :back="back" wide>
    <template #eyebrow><p class="project-meta">{{ project.year }}<template v-if="project.role"> · {{ l(project.role) }}</template></p></template>
    <p class="panel-intro project-lead">{{ l(project.summary) }}</p>

    <div v-if="project.links?.length" class="project-actions" :aria-label="t.projects.links" role="group">
      <a v-for="link in downloads" :key="link.url" :href="link.url" class="button button-primary" data-nav>
        <svg class="button-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2.5v8m0 0L4.75 7.25M8 10.5l3.25-3.25M3 13.5h10" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
        <span>{{ l(link.label) }}</span>
        <small v-if="link.note">{{ l(link.note) }}</small>
      </a>
      <a v-for="link in otherLinks" :key="link.url" :href="link.url" class="button" data-nav>{{ l(link.label) }} <span aria-hidden="true">↗</span></a>
    </div>

    <MediaGallery v-if="project.media?.length" :items="project.media" :label="t.projects.media" />

    <div class="project-body">
      <section class="prose" :aria-label="t.projects.about">
        <p v-for="paragraph in l(project.description) ?? []" :key="paragraph">{{ paragraph }}</p>
      </section>
      <dl class="project-facts" :aria-label="t.projects.details">
        <div v-for="fact in facts" :key="fact.label"><dt>{{ fact.label }}</dt><dd>{{ fact.value }}</dd></div>
      </dl>
    </div>
  </ContentPanel>
</template>
