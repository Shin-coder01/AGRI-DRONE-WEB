export default function NewsletterSection() {
  return (
    <section id="newsletter" className="premium-band text-white">
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-green-300">Market alerts</p>
        <h2 className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl">Get drone deals and subsidy alerts</h2>
        <p className="mt-3 text-sm leading-6 text-white/65 sm:text-base">Join 10,000+ farmers. No spam. Unsubscribe anytime.</p>
        <form action="https://formspree.io/f/mwkgyqyr" method="POST" className="mx-auto mt-7 flex max-w-xl flex-col gap-3 sm:flex-row">
          <input
            type="email"
            name="email"
            required
            placeholder="your@email.com"
            className="min-h-11 flex-1 rounded-lg border border-white/15 bg-white/10 px-4 text-sm text-white outline-none transition-all duration-200 placeholder:text-white/45 focus:border-white/35 focus:ring-4 focus:ring-white/10"
          />
          <button type="submit" className="btn-premium">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
