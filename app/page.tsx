export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#1f2937] text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6">
          Discord Productivity Tool
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Schedule Discord Announcements<br />
          <span className="text-[#58a6ff]">Across All Your Servers</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Automate recurring announcements, event reminders, and scheduled messages across multiple Discord servers — no more manual posting.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-lg transition-colors"
        >
          Get Started — $12/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. Instant access after payment.</p>

        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          <div className="bg-[#161b22] rounded-lg p-4">
            <div className="text-2xl font-bold text-[#58a6ff]">∞</div>
            <div className="text-sm text-[#8b949e] mt-1">Scheduled Messages</div>
          </div>
          <div className="bg-[#161b22] rounded-lg p-4">
            <div className="text-2xl font-bold text-[#58a6ff]">10+</div>
            <div className="text-sm text-[#8b949e] mt-1">Servers Supported</div>
          </div>
          <div className="bg-[#161b22] rounded-lg p-4">
            <div className="text-2xl font-bold text-[#58a6ff]">24/7</div>
            <div className="text-sm text-[#8b949e] mt-1">Bot Uptime</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$12</div>
          <div className="text-[#8b949e] mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Connect up to 10 Discord servers',
              'Unlimited scheduled messages',
              'Recurring & one-time schedules',
              'Event reminders & announcements',
              'Dashboard with message history',
              'Discord OAuth login',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Start Scheduling Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does the Discord bot work?',
              a: 'After subscribing, you invite our bot to your servers. The bot reads your scheduled messages from the dashboard and delivers them at the exact times you set — no manual effort needed.',
            },
            {
              q: 'Can I schedule recurring messages?',
              a: 'Yes. You can set messages to repeat daily, weekly, monthly, or on a custom cron schedule. Perfect for weekly announcements, event reminders, or daily tips.',
            },
            {
              q: 'What happens if I cancel?',
              a: 'You keep access until the end of your billing period. After that, the bot stops delivering messages and your scheduled messages are paused — no data is deleted.',
            },
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] rounded-lg p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm">
        &copy; {new Date().getFullYear()} Discord Scheduled Message Manager. All rights reserved.
      </footer>
    </main>
  )
}
