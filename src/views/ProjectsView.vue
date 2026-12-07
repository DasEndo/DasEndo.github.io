<script setup>
import { RouterLink } from 'vue-router';
import ContentPanel from '../components/ContentPanel.vue';
import { publishedProjects } from '../content/projects.js';
import { useI18n } from '../i18n.js';
import { localizedPath } from '../paths.js';

const { locale, t, l } = useI18n();
</script>

<template>
  <ContentPanel :title="t.projects.title" wide>
    <p class="panel-intro">{{ t.projects.intro }}</p>
    <ul v-if="publishedProjects.length" class="project-grid">
      <li v-for="project in publishedProjects" :key="project.slug">
        <RouterLink :to="localizedPath('project', locale, project.slug)" class="project-card" data-nav>
          <div class="project-cover"><img :src="project.cover" alt="" loading="lazy" decoding="async"></div>
          <div class="project-card-body">
            <p class="project-meta">{{ project.year }}<template v-if="project.role"> · {{ l(project.role) }}</template></p>
            <h2>{{ project.title }} <span class="card-arrow" aria-hidden="true">→</span></h2>
            <p class="project-summary">{{ l(project.summary) }}</p>
            <ul v-if="project.skills?.length" class="tag-list" :aria-label="t.projects.tools">
              <li v-for="skill in project.skills" :key="skill">{{ skill }}</li>
            </ul>
          </div>
        </RouterLink>
      </li>
    </ul>
    <p v-else class="prose empty-state">{{ t.projects.empty }}</p>
  </ContentPanel>
</template>
