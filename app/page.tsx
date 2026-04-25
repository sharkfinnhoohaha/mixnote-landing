"use client";

import { useState } from "react";

export default function Landing() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      // In production, send to backend
      console.log("Signup:", email);
    }
  };

  return (
    <div className="min-h-screen bg-mix-dark text-white">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/20 via-transparent to-purple-900/20" />
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-4 py-2 text-sm text-indigo-400">
            <span>🎵</span>
            <span>Built for mixing & mastering engineers</span>
          </div>

          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
            Turn vague feedback into{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              laser‑sharp mixes
            </span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-400">
            MixNote lets clients drop a comment right on the waveform, so you get a precise timestamp and exact request — no more "make it pop more." It's the fast-track from "what should I do?" to "done."
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-lg bg-mix-panel px-4 py-3 text-white placeholder-slate-500 outline-none ring-1 ring-slate-700 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="rounded-lg bg-indigo-500 px-6 py-3 font-semibold text-white transition hover:bg-indigo-400"
              >
                Get Started — No Guesswork
              </button>
            </form>
          ) : (
            <div className="mx-auto max-w-md rounded-lg bg-green-500/10 p-4 text-green-400">
              🎉 You're on the list! We'll be in touch.
            </div>
          )}

          <p className="mt-4 text-sm text-slate-500">Trusted by 500+ mixing & mastering engineers who hate vague requests.</p>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: "🎯",
                title: "Instant Precision",
                desc: "Click-to-comment pins the exact moment and element, eliminating guesswork.",
              },
              {
                icon: "⚡",
                title: "Streamlined Workflow",
                desc: "All feedback lands in one tidy, searchable thread attached to the track.",
              },
              {
                icon: "👆",
                title: "Client-Friendly Clarity",
                desc: "Even non-technical clients can point, comment, and approve with a single tap.",
              },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl bg-mix-panel p-8 ring-1 ring-slate-800">
                <div className="mb-4 text-3xl">{f.icon}</div>
                <h3 className="mb-3 text-xl font-semibold">{f.title}</h3>
                <p className="text-slate-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-12 text-center text-3xl font-bold">How It Works</h2>
          <div className="space-y-8">
            {[
              { step: "1", title: "Upload", desc: "Drop your mix into MixNote." },
              { step: "2", title: "Clients Click", desc: "They click anywhere on the waveform to leave timestamped notes." },
              { step: "3", title: "You Reply", desc: "Reply directly on the comment, make the tweak, close the loop." },
            ].map((s) => (
              <div key={s.step} className="flex items-start gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-lg font-bold">
                  {s.step}
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{s.title}</h3>
                  <p className="text-slate-400">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold">Stop guessing. Start mixing.</h2>
          <p className="mb-8 text-slate-400">Join the waitlist and be the first to try MixNote.</p>
          <a
            href="#"
            className="inline-block rounded-lg bg-indigo-500 px-8 py-4 font-semibold text-white transition hover:bg-indigo-400"
          >
            Get Started — No Guesswork
          </a>
        </div>
      </section>

      <footer className="px-6 py-8 text-center text-sm text-slate-600">
        Built with ❤️ by Overlook Strategy
      </footer>
    </div>
  );
}
