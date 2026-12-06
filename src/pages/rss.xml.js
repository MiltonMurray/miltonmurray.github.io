import rss from '@astrojs/rss';
import { getPosts } from '../lib';
import { SITE } from '../site';

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: `${SITE.name} · Blog`,
    description: 'Notes on backend engineering, distributed systems, enterprise architecture, and agentic AI.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/blog/${post.id}/`,
    })),
  });
}
