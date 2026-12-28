import { BASE_URL, RSS_PATH, SITE_DESCRIPTION, SITE_NAME } from '@/constants';
import { BlogPost } from '@/types/blog';

const XML_ENTITIES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' };

function escapeXml(value: string): string {
  return (
    value
      // XML 1.0에서 허용하지 않는 제어 문자가 하나라도 있으면 피드 전체를 읽을 수 없다.

      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
      .replace(/[&<>"']/g, (char) => XML_ENTITIES[char])
  );
}

export function createRssFeed(posts: BlogPost[]): string {
  const items = posts.map((post) => {
    const url = escapeXml(`${BASE_URL}/blog/${post.id}`);
    return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(post.subtitle)}</description>
      <category>${escapeXml(post.category)}</category>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
    </item>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <link>${escapeXml(`${BASE_URL}/blog`)}</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>ko</language>
    <atom:link href="${escapeXml(`${BASE_URL}${RSS_PATH}`)}" rel="self" type="application/rss+xml"/>
${items.join('\n')}
  </channel>
</rss>
`;
}
