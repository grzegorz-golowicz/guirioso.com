import { getCollection } from 'astro:content';

/** All published projects: featured first, then newest first. */
export async function getProjects() {
  const projects = await getCollection('projects', ({ data }) => !data.placeholder);
  return projects.sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      b.data.date.valueOf() - a.data.date.valueOf(),
  );
}
