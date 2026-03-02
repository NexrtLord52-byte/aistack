import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'

const TOOLS_DIR = path.join(process.cwd(), 'content/tools')
const POSTS_DIR = path.join(process.cwd(), 'content/posts')

export interface Tool {
  slug: string
  name: string
  tagline: string
  description: string
  category: string
  rating: number
  price: string
  tier: string
  badge: string
  affiliateUrl: string
  accentColor: string
  pros: string[]
  cons: string[]
  content: string
  readTime: number
  updatedLabel: string
  publishedAt: string
  updatedAt: string
  features: Record<string, string>
}

export interface Post {
  slug: string
  title: string
  excerpt: string
  category: string
  readTime: number
  date: string
  publishedAt: string
}

function getFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir).filter((f) => f.endsWith('.mdx'))
}

export async function getAllTools(): Promise<Tool[]> {
  const files = getFiles(TOOLS_DIR)

  const tools = files.map((filename) => {
    const slug = filename.replace('.mdx', '')
    const raw = fs.readFileSync(path.join(TOOLS_DIR, filename), 'utf-8')
    const { data, content } = matter(raw)
    const rt = readingTime(content)

    return {
      slug,
      name: data.name ?? slug,
      tagline: data.tagline ?? '',
      description: data.description ?? '',
      category: data.category ?? 'General',
      rating: data.rating ?? 4.5,
      price: data.price ?? 'Free',
      tier: data.tier ?? 'Mid-Range',
      badge: data.badge ?? 'Recommended',
      affiliateUrl: data.affiliateUrl ?? '#',
      accentColor: data.accentColor ?? '#4F8EF7',
      pros: data.pros ?? [],
      cons: data.cons ?? [],
      content,
      readTime: Math.ceil(rt.minutes),
      updatedLabel: data.updatedLabel ?? 'Jan 2026',
      publishedAt: data.publishedAt ?? new Date().toISOString(),
      updatedAt: data.updatedAt ?? new Date().toISOString(),
      features: data.features ?? {},
    } as Tool
  })

  // Sort by rating desc
  return tools.sort((a, b) => b.rating - a.rating)
}

export async function getToolBySlug(slug: string): Promise<Tool | null> {
  const filePath = path.join(TOOLS_DIR, `${slug}.mdx`)
  if (!fs.existsSync(filePath)) return null

  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)
  const rt = readingTime(content)

  return {
    slug,
    name: data.name,
    tagline: data.tagline,
    description: data.description,
    category: data.category,
    rating: data.rating,
    price: data.price,
    tier: data.tier,
    badge: data.badge,
    affiliateUrl: data.affiliateUrl,
    accentColor: data.accentColor,
    pros: data.pros,
    cons: data.cons,
    content,
    readTime: Math.ceil(rt.minutes),
    updatedLabel: data.updatedLabel,
    publishedAt: data.publishedAt,
    updatedAt: data.updatedAt,
    features: data.features ?? {},
  }
}

export async function getAllPosts(): Promise<Post[]> {
  const files = getFiles(POSTS_DIR)

  const posts = files.map((filename) => {
    const slug = filename.replace('.mdx', '')
    const raw = fs.readFileSync(path.join(POSTS_DIR, filename), 'utf-8')
    const { data, content } = matter(raw)
    const rt = readingTime(content)

    return {
      slug,
      title: data.title,
      excerpt: data.excerpt,
      category: data.category,
      readTime: Math.ceil(rt.minutes),
      date: data.date,
      publishedAt: data.publishedAt ?? new Date().toISOString(),
    } as Post
  })

  return posts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
}
