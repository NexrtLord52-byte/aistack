# AIStack — AI Tools Affiliate Blog

Premium affiliate blog for AI tool reviews. Built with Next.js 15, TypeScript, Tailwind CSS, and MDX.

## 🚀 Quick Start (Deploy in 15 Minutes)

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment variables
```bash
cp .env.example .env.local
# Edit .env.local with your values
```

### 3. Run locally
```bash
npm run dev
# → http://localhost:3000
```

### 4. Deploy to Vercel (free)
```bash
npm install -g vercel
vercel
# Follow prompts — site live in ~2 minutes
```

---

## 📁 Project Structure

```
aistack/
├── app/
│   ├── layout.tsx              # Root layout + metadata
│   ├── page.tsx                # Home page
│   ├── tools/
│   │   ├── page.tsx            # Tool listing with filter
│   │   └── [slug]/page.tsx     # Individual tool reviews
│   ├── about/page.tsx          # About + methodology
│   ├── affiliate-disclosure/   # FTC compliance
│   ├── privacy/                # Privacy policy
│   ├── feed.xml/route.ts       # RSS feed
│   └── api/subscribe/route.ts  # Newsletter API
├── components/
│   ├── Nav.tsx                 # Sticky navigation
│   ├── Footer.tsx              # Site footer
│   ├── AffiliateButton.tsx     # Revenue CTA buttons
│   ├── ComparisonTable.tsx     # Tool comparison tables
│   ├── ProsCons.tsx            # Pros/cons grid
│   ├── ToolSidebar.tsx         # Sticky review sidebar
│   ├── FloatingDealButton.tsx  # Floating affiliate CTA
│   ├── JsonLd.tsx              # SEO structured data
│   ├── Stars.tsx               # Rating display
│   ├── Badge.tsx               # Category/status badges
│   ├── DisclosureBanner.tsx    # FTC disclosure banner
│   ├── NewsletterForm.tsx      # Email capture
│   ├── ToolRankCard.tsx        # Homepage ranking list
│   ├── PostCard.tsx            # Blog post cards
│   └── ToolCard.tsx            # Tool grid cards
├── content/
│   └── tools/                  # MDX review files
│       ├── jasper-ai.mdx
│       ├── copy-ai.mdx
│       └── midjourney-v7.mdx
└── lib/
    └── content.ts              # MDX content loader
```

---

## ✍️ Adding a New Tool Review

Create a new MDX file in `content/tools/your-tool-name.mdx`:

```mdx
---
name: "Tool Name"
tagline: "One-line description"
description: "2–3 sentence overview for meta description and intro"
category: "Writing"  # Writing | Image Generation | Productivity | Automation | Video | SEO
rating: 4.7
price: "$29/mo"
tier: "Mid-Range"    # Budget | Mid-Range | Premium
badge: "Best Pick"   # Best Pick | Editor's Choice | Best Value | Recommended
affiliateUrl: "https://tool.com/?ref=YOURID"
accentColor: "#4F8EF7"
updatedLabel: "Feb 2026"
publishedAt: "2026-02-01T00:00:00Z"
updatedAt: "2026-02-01T00:00:00Z"
pros:
  - "Advantage one"
  - "Advantage two"
cons:
  - "Limitation one"
features:
  words: "Unlimited"
  team: "Yes"
  api: "Yes"
---

## Your review content here

Use MDX components inline:

<AffiliateButton href="https://tool.com/?ref=YOURID" primary>
  Try Free →
</AffiliateButton>
```

The tool automatically appears in:
- Homepage top 5 (sorted by rating)
- /tools grid and comparison table
- RSS feed
- Sitemap

---

## 💰 Affiliate Programs to Apply For

| Program | Commission | Apply At |
|---|---|---|
| Jasper AI | 30% recurring | partnerstack.com |
| Copy.ai | 45% year 1 | copy.ai/affiliates |
| Notion | $10–15/signup | notion.so/affiliates |
| Zapier | 15–25% | zapier.com/affiliate |
| Writesonic | 30% recurring | writesonic.com/affiliates |
| Midjourney | Check site | midjourney.com |

Replace `?ref=YOURID` in MDX files with your actual affiliate IDs.

---

## 📧 Newsletter Setup

**Option A — Beehiiv (recommended for monetization):**
1. Create account at beehiiv.com
2. Get your Publication ID and API key
3. Add to `.env.local`
4. Uncomment Option A in `app/api/subscribe/route.ts`

**Option B — Resend:**
1. Create account at resend.com
2. Get API key and Audience ID
3. Add to `.env.local`
4. Uncomment Option B in `app/api/subscribe/route.ts`

---

## 🔍 SEO Setup

After deploying:

1. **Generate sitemap:**
```bash
npm run build
npx next-sitemap
```

2. **Submit to Google Search Console:**
   - Add property for your domain
   - Submit `https://yourdomain.com/sitemap.xml`

3. **Structured data:** Already included — `ReviewSchema` component adds JSON-LD to every tool page.

4. **Target keywords per post:**
   - `[tool name] review 2026`
   - `[tool name] vs [competitor] 2026`
   - `best AI tools for [use case] 2026`

---

## 🏗️ Build & Deploy

```bash
# Build
npm run build

# Generate sitemap
npx next-sitemap

# Deploy
vercel --prod
```
