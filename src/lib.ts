import { getCollection, type CollectionEntry } from 'astro:content';

export async function getPosts() {
  await loadGraph();
  return (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

export async function getProjects() {
  return (await getCollection('work', ({ data }) => !data.draft)).sort((a, b) => a.data.order - b.data.order);
}

export function formatDate(d: Date) {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}

export function readingMinutes(text: string) {
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 230));
}

// ---------- Content types and how ideas connect ----------

export const TYPES = {
  note: { label: 'Note', plural: 'Notes', path: '/blog/notes/' },
  article: { label: 'Article', plural: 'Articles', path: '/blog/articles/' },
  experiment: { label: 'Experiment', plural: 'Experiments', path: '/blog/experiments/' },
} as const;
export type PostType = keyof typeof TYPES;

// Routes that sit beside /blog/<post-id>/; a post can't use these as its file name.
const RESERVED_POST_IDS = ['notes', 'articles', 'experiments'];

type Entry = CollectionEntry<'blog'> | CollectionEntry<'work'>;
export interface LinkItem { href: string; title: string; kind: string; date?: Date }

const keyOf = (collection: string, id: string) => `${collection}/${id}`;
const itemOf = (e: Entry): LinkItem =>
  e.collection === 'blog'
    ? { href: `/blog/${e.id}/`, title: e.data.title, kind: TYPES[e.data.type].label, date: e.data.pubDate }
    : { href: `/work/${e.id}/`, title: e.data.title, kind: 'Case study' };
const sortItems = (a: LinkItem, b: LinkItem) => (a.date?.valueOf() ?? Infinity) - (b.date?.valueOf() ?? Infinity);

let graph: Promise<Map<string, Entry>> | undefined;

// Loads every entry once and fails the build on a broken or draft link.
// Astro itself only logs an error for a missing reference and ships the page anyway.
function loadGraph() {
  graph ??= (async () => {
    const all: Entry[] = [...(await getCollection('blog')), ...(await getCollection('work'))];
    const byKey = new Map(all.map((e) => [keyOf(e.collection, e.id), e]));
    const problems: string[] = [];
    for (const e of all) {
      if (e.collection === 'blog' && RESERVED_POST_IDS.includes(e.id)) problems.push(`blog/${e.id}: "${e.id}" is reserved for the ${e.id} listing page; rename the file.`);
      for (const r of [...e.data.buildsOnPosts, ...e.data.buildsOnWork]) {
        const target = byKey.get(keyOf(r.collection, r.id));
        if (!target) problems.push(`${keyOf(e.collection, e.id)} builds on ${keyOf(r.collection, r.id)}, which doesn't exist.`);
        else if (!e.data.draft && target.data.draft) problems.push(`${keyOf(e.collection, e.id)} is published but builds on ${keyOf(r.collection, r.id)}, which is a draft.`);
      }
    }
    if (problems.length) throw new Error(`Broken content links:\n- ${problems.join('\n- ')}`);
    return byKey;
  })();
  return graph;
}

// Everything the "How this idea developed" section needs. Drafts never appear.
// Notes are seeds: a note lists everything that grew from it, however many steps
// away, and later work names the seed notes it started from.
export async function getConnections(entry: Entry) {
  const byKey = await loadGraph();
  const self = keyOf(entry.collection, entry.id);
  const live = [...byKey.values()].filter((e) => !e.data.draft);
  const parentsOf = (e: Entry) =>
    [...e.data.buildsOnPosts, ...e.data.buildsOnWork]
      .map((r) => byKey.get(keyOf(r.collection, r.id))!)
      .filter((p) => !p.data.draft);
  const childrenOf = (k: string) =>
    live.filter((e) => [...e.data.buildsOnPosts, ...e.data.buildsOnWork].some((r) => keyOf(r.collection, r.id) === k));
  // Walk the links in one direction, guarding against accidental loops.
  const walk = (start: Entry, next: (e: Entry) => Entry[]) => {
    const seen = new Map<string, Entry>();
    const stack = next(start);
    while (stack.length) {
      const e = stack.pop()!;
      const k = keyOf(e.collection, e.id);
      if (k === self || seen.has(k)) continue;
      seen.set(k, e);
      stack.push(...next(e));
    }
    return [...seen.values()];
  };

  const parents = parentsOf(entry);
  const isNote = entry.collection === 'blog' && entry.data.type === 'note';
  const directKeys = new Set(parents.map((e) => keyOf(e.collection, e.id)));

  const buildsOn = parents.map(itemOf).sort(sortItems);
  // Seed notes further up the chain than the direct "Builds on" links.
  const startedAs = isNote
    ? []
    : walk(entry, parentsOf)
        .filter((e) => e.collection === 'blog' && e.data.type === 'note' && !directKeys.has(keyOf(e.collection, e.id)))
        .map(itemOf)
        .sort(sortItems);
  // A note shows the whole tree it seeded; anything else shows its next step.
  const followedBy = (isNote ? walk(entry, (e) => childrenOf(keyOf(e.collection, e.id))) : childrenOf(self))
    .map(itemOf)
    .sort(sortItems);

  const seriesName = entry.data.series?.trim();
  const series = seriesName
    ? live.filter((e) => e.data.series?.trim() === seriesName).map((e) => ({ ...itemOf(e), current: keyOf(e.collection, e.id) === self })).sort(sortItems)
    : [];
  return { isNote, startedAs, buildsOn, followedBy, seriesName, series: series.length > 1 ? series : [] };
}
