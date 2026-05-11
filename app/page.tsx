export default function Home() {
  return (
    <>
      <main className="flex-1 w-full">
        {/* Hero */}
        <section className="px-6 sm:px-8 pt-16 sm:pt-24 pb-20 sm:pb-28 border-b border-[var(--rule)]">
          <div className="max-w-3xl mx-auto">
            <p className="font-serif italic text-sm sm:text-base tracking-wide text-[var(--accent)] mb-6">
              Founder Files
              <span className="ml-3 not-italic font-sans tracking-[0.2em] uppercase text-[10px] text-[var(--ink)]/60">
                Vol. 01 · Weekly
              </span>
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl leading-[1.05] tracking-tight mb-6">
              The real story behind every shipped product.
            </h1>
            <p className="font-sans text-lg sm:text-xl leading-relaxed text-[var(--ink)]/75 max-w-2xl mb-10">
              A free weekly read for non-technical founders building MVPs with
              AI tools. The post-launch truth, the post-mortems, and the messy
              middle no one tweets about.
            </p>

            <div
              id="newsletter-embed"
              className="bg-white/60 border border-[var(--rule)] rounded-md p-4 sm:p-6 mb-4"
            >
              <iframe
                data-tally-src="https://tally.so/embed/MevMaE?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
                loading="lazy"
                width="100%"
                height={211}
                frameBorder={0}
                marginHeight={0}
                marginWidth={0}
                title="Waitlist email"
              />
            </div>
            <p className="font-sans text-xs text-[var(--ink)]/55">
              Free. One issue per week. Unsubscribe anytime.
            </p>
          </div>
        </section>

        {/* What's inside */}
        <section className="px-6 sm:px-8 py-20 sm:py-24 border-b border-[var(--rule)]">
          <div className="max-w-3xl mx-auto">
            <p className="font-sans text-xs tracking-[0.25em] uppercase text-[var(--ink)]/55 mb-10">
              What's inside each issue
            </p>
            <div className="grid sm:grid-cols-3 gap-10 sm:gap-8">
              <div>
                <p className="font-serif italic text-sm text-[var(--accent)] mb-3">
                  No. 01
                </p>
                <h3 className="font-serif text-2xl leading-snug mb-3">
                  Real post-mortems
                </h3>
                <p className="font-sans text-[15px] leading-relaxed text-[var(--ink)]/75">
                  Not curated highlight reels. The pivots, the dead ends, the
                  parts the founder usually edits out.
                </p>
              </div>
              <div>
                <p className="font-serif italic text-sm text-[var(--accent)] mb-3">
                  No. 02
                </p>
                <h3 className="font-serif text-2xl leading-snug mb-3">
                  Overnight-success debunks
                </h3>
                <p className="font-sans text-[15px] leading-relaxed text-[var(--ink)]/75">
                  The four-year version of the six-month story. What actually
                  happened before the launch tweet went viral.
                </p>
              </div>
              <div>
                <p className="font-serif italic text-sm text-[var(--accent)] mb-3">
                  No. 03
                </p>
                <h3 className="font-serif text-2xl leading-snug mb-3">
                  Post-launch reality
                </h3>
                <p className="font-sans text-[15px] leading-relaxed text-[var(--ink)]/75">
                  What broke, who churned, what they wish they'd known on day
                  one. The stuff that doesn't fit in a thread.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Sample teasers */}
        <section className="px-6 sm:px-8 py-20 sm:py-24 border-b border-[var(--rule)]">
          <div className="max-w-3xl mx-auto">
            <p className="font-sans text-xs tracking-[0.25em] uppercase text-[var(--ink)]/55 mb-10">
              A sample of what you'll read
            </p>
            <ol className="divide-y divide-[var(--rule)]">
              <li className="py-6 flex items-baseline gap-6">
                <span className="font-serif italic text-[var(--accent)] text-lg w-10 shrink-0">
                  01
                </span>
                <h4 className="font-serif text-2xl sm:text-3xl leading-snug">
                  Why it took 4 years to look like 6 months.
                </h4>
              </li>
              <li className="py-6 flex items-baseline gap-6">
                <span className="font-serif italic text-[var(--accent)] text-lg w-10 shrink-0">
                  02
                </span>
                <h4 className="font-serif text-2xl sm:text-3xl leading-snug">
                  The first 30 days after launch, in their own words.
                </h4>
              </li>
              <li className="py-6 flex items-baseline gap-6">
                <span className="font-serif italic text-[var(--accent)] text-lg w-10 shrink-0">
                  03
                </span>
                <h4 className="font-serif text-2xl sm:text-3xl leading-snug">
                  What broke that nobody warned them about.
                </h4>
              </li>
            </ol>
          </div>
        </section>

        {/* Who's writing */}
        <section className="px-6 sm:px-8 py-20 sm:py-24 border-b border-[var(--rule)]">
          <div className="max-w-3xl mx-auto">
            <p className="font-sans text-xs tracking-[0.25em] uppercase text-[var(--ink)]/55 mb-8">
              Who's writing this
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl leading-tight mb-4">
              Kyle Cupples · Code Untold
            </h2>
            <p className="font-serif italic text-xl sm:text-2xl leading-snug text-[var(--ink)]/80 mb-6 max-w-2xl">
              "I help non-technical founders ship the right MVP, not just ship
              fast."
            </p>
            <p className="font-sans text-[15px] leading-relaxed text-[var(--ink)]/75 max-w-2xl mb-6">
              20+ MVPs shipped. Theanna partner. I've watched a lot of products
              go live — and every single one has a story the launch tweet didn't
              tell. Founder Files is that other story.
            </p>
            <a
              href="https://codeuntold.com"
              className="font-sans text-sm underline decoration-[var(--accent)] decoration-2 underline-offset-4 hover:text-[var(--accent)]"
            >
              codeuntold.com
            </a>
          </div>
        </section>

        {/* Testimonial */}
        <section className="px-6 sm:px-8 py-20 sm:py-24 border-b border-[var(--rule)]">
          <div className="max-w-3xl mx-auto">
            <blockquote className="font-serif text-2xl sm:text-3xl leading-snug italic text-[var(--ink)]/90">
              "I recommend Kyle to literally everyone and I mean that. Our
              founders walk away feeling more confident and more capable than
              when they started. He's just genuinely good at this."
            </blockquote>
            <p className="font-sans text-sm tracking-wide uppercase text-[var(--ink)]/60 mt-6">
              Nomiki Petrolla · Founder, Theanna
            </p>
          </div>
        </section>

        {/* CTA strip */}
        <section className="px-6 sm:px-8 py-20 sm:py-24 bg-[var(--ink)] text-[var(--paper)]">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl sm:text-5xl leading-tight mb-6">
              Read what they wish they'd known.
            </h2>
            <p className="font-sans text-[var(--paper)]/70 max-w-xl mx-auto mb-8">
              One issue a week. The real story, not the highlight reel.
            </p>
            <a
              href="#newsletter-embed"
              className="inline-block bg-[var(--accent)] text-[var(--paper)] font-sans text-sm tracking-[0.18em] uppercase px-8 py-4 hover:opacity-90 transition-opacity"
            >
              Join the waitlist →
            </a>
          </div>
        </section>
      </main>

      <footer className="px-6 sm:px-8 py-10">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="font-serif italic text-sm text-[var(--ink)]/70">
            Founder Files — © 2026 Code Untold
          </p>
          <a
            href="mailto:kyle.cupples@codeuntold.com"
            className="font-sans text-sm text-[var(--ink)]/70 hover:text-[var(--accent)]"
          >
            kyle.cupples@codeuntold.com
          </a>
        </div>
      </footer>
    </>
  );
}
