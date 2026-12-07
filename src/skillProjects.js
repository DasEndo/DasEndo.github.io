import { skillAreas } from './content/skills.js';
import { projects, publishedProjects } from './content/projects.js';

// Projects list the skills they use by name (see projects.js). A typo would silently drop the link, so fail the build instead.
const knownSkills = new Set(skillAreas.flatMap(area => area.skills.map(skill => skill.name)));
for (const project of projects) {
  for (const name of project.skills ?? []) {
    if (!knownSkills.has(name)) throw new Error(`Project "${project.slug}" uses the skill "${name}", which is not in src/content/skills.js. Add it there or fix the spelling.`);
  }
}

export const projectsUsingSkill = name => publishedProjects.filter(project => project.skills?.includes(name));
