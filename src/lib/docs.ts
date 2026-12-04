/**
 * The docs (theme.config.mjs → docs): the pages in sidebar order and their
 * addresses. `index` is /docs/; every other page is /docs/<file name>/.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { settings } from '@/config/theme.config.mjs';

export type Doc = CollectionEntry<'docs'>;

/** The sidebar's groups, in the order they appear (theme.config.mjs → docsGroups). */
export const docGroups: readonly string[] = settings.docsGroups;

export async function getDocs(): Promise<Doc[]> {
  const docs = await getCollection('docs');
  return docs.sort(
    (a, b) =>
      docGroups.indexOf(a.data.group) - docGroups.indexOf(b.data.group) ||
      a.data.order - b.data.order
  );
}

export const getDocUrl = (doc: Doc) => (doc.id === 'index' ? '/docs/' : `/docs/${doc.id}/`);
