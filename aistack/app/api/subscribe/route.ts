import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json()

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
    }

    // ─── OPTION A: Beehiiv (recommended for monetization) ───────────────────
    // const res = await fetch(`https://api.beehiiv.com/v2/publications/${process.env.BEEHIIV_PUB_ID}/subscriptions`, {
    //   method: 'POST',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Authorization: `Bearer ${process.env.BEEHIIV_API_KEY}`,
    //   },
    //   body: JSON.stringify({ email, reactivate_existing: true, send_welcome_email: true }),
    // })

    // ─── OPTION B: Resend ────────────────────────────────────────────────────
    // await fetch('https://api.resend.com/contacts', {
    //   method: 'POST',
    //   headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ email, audience_id: process.env.RESEND_AUDIENCE_ID }),
    // })

    // ─── TEMP: Log to console until you connect a provider ──────────────────
    console.log(`New subscriber: ${email}`)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Subscribe error:', error)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
