import { getAllTools, getAllPosts } from '@/lib/content'

export async function GET() {
  const tools = await getAllTools()
  const posts = await getAllPosts()

  const baseUrl = 'https://aistack.io'

  const items = [
    ...tools.map((t) => ({
      title: `${t.name} Review (2026): ${t.tagline}`,
      link: `${baseUrl}/tools/${t.slug}`,
      description: t.description,
      pubDate: new Date(t.publishedAt).toUTCString(),
      category: t.category,
    })),
    ...posts.map((p) => ({
      title: p.title,
      link: `${baseUrl}/blog/${p.slug}`,
      description: p.excerpt,
      pubDate: new Date(p.publishedAt).toUTCString(),
      category: p.category,
    })),
  ].sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime())

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>AIStack — Best AI Tools Reviews 2026</title>
    <link>${baseUrl}</link>
    <description>Independent AI tool reviews for creators and businesses. Updated monthly.</description>
    <language>en-US</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/feed.xml" rel="self" type="application/rss+xml"/>
    ${items
      .map(
        (item) => `
    <item>
      <title><![CDATA[${item.title}]]></title>
      <link>${item.link}</link>
      <description><![CDATA[${item.description}]]></description>
      <pubDate>${item.pubDate}</pubDate>
      <category>${item.category}</category>
      <guid isPermaLink="true">${item.link}</guid>
    </item>`
      )
      .join('')}
  </channel>
</rss>`

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 's-maxage=3600, stale-while-revalidate',
    },
  })
}
