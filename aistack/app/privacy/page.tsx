import type { Metadata } from 'next'
import { Badge } from '@/components/Badge'

export const metadata: Metadata = {
  title: 'Privacy Policy — AIStack',
  description: 'How AIStack collects, uses, and protects your personal information.',
}

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <Badge color="teal">Legal</Badge>
      <h1 className="mb-4 mt-4 font-serif text-4xl tracking-tight text-ink">Privacy Policy</h1>
      <p className="mb-10 font-mono text-xs text-ink-muted">Last updated: February 1, 2026</p>

      <div className="space-y-8 text-sm leading-relaxed text-ink-dim">
        {[
          {
            title: 'Information We Collect',
            body: 'We collect information you voluntarily provide, such as your email address when subscribing to our newsletter. We also collect usage data through analytics tools (e.g., page views, time on site, device type) to improve our content. We do not collect sensitive personal information.',
          },
          {
            title: 'How We Use Your Information',
            body: 'Email addresses are used solely to send our newsletter. We never sell, rent, or share your personal information with third parties for their marketing purposes. Usage analytics help us understand which content is valuable to readers.',
          },
          {
            title: 'Cookies',
            body: 'This site uses essential cookies for basic functionality. If you consent, we may use analytics cookies (e.g., Google Analytics 4) to understand site usage. You can opt out of analytics cookies at any time via our cookie banner or your browser settings.',
          },
          {
            title: 'Third-Party Links',
            body: 'AIStack contains links to third-party websites (including affiliate partners). We are not responsible for the privacy practices of these third parties. We recommend reviewing the privacy policies of any third-party sites you visit.',
          },
          {
            title: 'Data Retention',
            body: 'Newsletter subscriber data is retained until you unsubscribe. Analytics data is retained for 14 months per Google Analytics defaults. You may request deletion of your personal data at any time.',
          },
          {
            title: 'Your Rights',
            body: 'Depending on your location, you may have rights under GDPR, CCPA, or similar laws including: access to your data, correction of inaccurate data, deletion of your data, and opting out of data sale (we do not sell data). To exercise these rights, contact us at the email below.',
          },
          {
            title: 'Contact',
            body: 'Privacy questions: privacy@aistack.io',
          },
        ].map((section) => (
          <div key={section.title}>
            <h2 className="mb-3 font-sora text-base font-bold text-ink">{section.title}</h2>
            <p>{section.body}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
