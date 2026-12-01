import { getCollection } from 'astro:content';

export async function getPublishedCaseStudies() {
  const entries = await getCollection('caseStudies', ({ data }) => !data.draft);
  return entries.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}
