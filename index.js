import React, { useState } from "react";

// RMT Brand Refresh — Wireframe Preview (React + Tailwind)
// Goals: modern, family-friendly, premium; consistent across web/social; ready to hand to a designer/dev.
// Notes: No external UI libs; all Tailwind. Swap assets (logo, photos, URLs) when ready.

const palette = {
  brand: "indigo-700",
  brandLight: "indigo-50",
  brandMid: "indigo-200",
  dark: "slate-900",
  mid: "slate-600",
  light: "slate-100",
  accent: "amber-500",
};

const tiers = [
  {
    name: "Core",
    price: "$150/mo",
    blurb: "30 minutes weekly • Guaranteed 4 lessons/mo",
    features: [
      "1:1 live on Zoom",
      "Personalized lesson notes",
      "Beginner to advanced",
    ],
    cta: "Start Virtual Lessons",
    popular: false,
  },
  {
    name: "Enhanced",
    price: "$220/mo",
    blurb: "45 minutes weekly • Most Popular",
    features: [
      "Progress goals + check-ins",
      "Access to student community",
      "Book guide included",
    ],
    cta: "Try a Free Trial",
    popular: true,
  },
  {
    name: "Premier",
    price: "$285/mo",
    blurb: "60 min weekly or 2×30 • Best Value",
    features: [
      "Priority scheduling",
      "15% off online classes",
      "Early course access",
    ],
    cta: "Talk to Us",
    popular: false,
  },
];

const instruments = [
  { name: "Voice", emoji: "🎤" },
  { name: "Piano", emoji: "🎹" },
  { name: "Guitar", emoji: "🎸" },
  { name: "Violin", emoji: "🎻" },
  { name: "Flute", emoji: "🎼" },
  { name: "Percussion", emoji: "🥁" },
];

const faqs = [
  {
    q: "How do Zoom lessons work?",
    a: "Book a time, get a Zoom link by email/text, and meet your instructor live. We warm up, build fundamentals, and learn a song matched to your level.",
  },
  {
    q: "Do I need prior experience?",
    a: "No. We teach complete beginners through advanced students and tailor the plan to your goals.",
  },
  {
    q: "What about months with 5 weeks?",
    a: "We guarantee four lessons per month—there’s no extra charge when a month includes a fifth week.",
  },
  {
    q: "Can I switch instruments or packages?",
    a: "Anytime. Just let our team know and we’ll adjust your plan.",
  },
];

export default function RMTBrandRefreshPreview() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Referral Banner */}
      <div className="w-full bg-indigo-700 text-white text-sm">
        <div className="mx-auto max-w-7xl px-4 py-2 text-center">
          <span className="font-medium">Share the Music!</span> Refer a friend and you both get <span className="font-semibold">$25 off</span> next month. <a className="underline underline-offset-2" href="#referral">Learn more</a>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/75 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          {/* Logo lockup */}
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 grid place-items-center rounded-xl bg-indigo-700 text-white shadow-sm">
              {/* logo mark placeholder */}
              <span className="text-lg">♪</span>
            </div>
            <div className="leading-tight">
              <div className="font-bold tracking-tight">RMT Music & Fine Art</div>
              <div className="text-xs text-slate-500">Learn anywhere • Love every lesson</div>
            </div>
          </div>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#instruments" className="hover:text-indigo-700">Instruments</a>
            <a href="#pricing" className="hover:text-indigo-700">Pricing</a>
            <a href="#guitar" className="hover:text-indigo-700">Beginner Guitar</a>
            <a href="#directors" className="hover:text-indigo-700">For Directors</a>
            <a href="#book" className="inline-flex items-center rounded-xl bg-indigo-700 px-4 py-2 text-white font-medium shadow-sm hover:bg-indigo-800 transition">Start Lessons</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-b from-indigo-50 to-white">
        <div className="mx-auto max-w-7xl px-4 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-3 py-1 text-xs font-medium text-slate-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" /> Live on Zoom
            </div>
            <h1 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight">
              Music lessons that kids love—and parents trust
            </h1>
            <p className="mt-4 text-slate-700 text-lg">
              Expert teachers • Free 15‑minute trial • Flexible scheduling • Real progress every month
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a href="#book" className="inline-flex justify-center rounded-2xl bg-indigo-700 px-6 py-3 text-white font-semibold shadow hover:bg-indigo-800 transition">Book a Free Trial</a>
              <a href="#pricing" className="inline-flex justify-center rounded-2xl border border-slate-300 px-6 py-3 font-semibold hover:bg-white hover:shadow transition">See Packages</a>
            </div>
            <div className="mt-6 flex items-center gap-3 text-sm text-slate-600">
              <div className="flex -space-x-2">
                <span className="h-6 w-6 rounded-full bg-amber-200 border border-white" />
                <span className="h-6 w-6 rounded-full bg-indigo-200 border border-white" />
                <span className="h-6 w-6 rounded-full bg-emerald-200 border border-white" />
              </div>
              Trusted by families & directors across the U.S.
            </div>
          </div>
          <div className="relative">
            <div className="aspect-video w-full rounded-2xl bg-white border border-slate-200 shadow grid place-items-center">
              <div className="text-center p-6">
                <div className="text-6xl">🎶</div>
                <p className="mt-3 font-medium">Brand Refresh Preview</p>
                <p className="text-sm text-slate-600">Drop in a short instructor intro or student clip</p>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden md:block">
              <div className="rounded-xl bg-white border border-slate-200 shadow p-4 text-sm">
                <div className="font-semibold">What you’ll get</div>
                <ul className="mt-2 space-y-1 text-slate-700 list-disc list-inside">
                  <li>Personalized lesson plan</li>
                  <li>Friendly, vetted instructors</li>
                  <li>Clear next steps after trial</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { t: "Guaranteed Progress", d: "Four lessons per month, every month. No extra charge on 5‑week months." },
            { t: "Flexible & Fun", d: "Beginner‑friendly lessons that build confidence and skill." },
            { t: "Parents Welcome", d: "Transparent goals, notes, and simple monthly plans." },
            { t: "For Directors, Too", d: "Private lessons, masterclasses, accompaniment, and more." },
          ].map((c) => (
            <div key={c.t} className="rounded-2xl border border-slate-200 p-6 bg-white shadow-sm">
              <div className="text-2xl">✨</div>
              <div className="mt-3 font-semibold">{c.t}</div>
              <p className="mt-1 text-sm text-slate-600">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Instruments */}
      <section id="instruments" className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Choose your instrument</h2>
          <p className="mt-2 text-slate-600">Start with your favorite—switch anytime.</p>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {instruments.map((ins) => (
              <div key={ins.name} className="group rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm hover:shadow transition">
                <div className="text-4xl" aria-hidden>{ins.emoji}</div>
                <div className="mt-2 font-semibold">{ins.name}</div>
                <div className="mt-1 text-xs text-slate-500">Beginner to Advanced</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beginner Guitar Callout */}
      <section id="guitar" className="bg-gradient-to-b from-amber-50 to-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-16 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Beginner Guitar Course</h2>
            <p className="mt-2 text-slate-600">Self‑paced modules + live Q&A. Perfect for brand‑new players who want quick wins and solid fundamentals.</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              <li className="flex items-start gap-2"><span className="mt-1 h-2 w-2 rounded-full bg-amber-500" /> Free Module 1 Preview</li>
              <li className="flex items-start gap-2"><span className="mt-1 h-2 w-2 rounded-full bg-amber-500" /> 5 Core Modules</li>
              <li className="flex items-start gap-2"><span className="mt-1 h-2 w-2 rounded-full bg-amber-500" /> Weekly Live Q&A</li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a href="#" className="inline-flex rounded-xl bg-amber-500 px-5 py-2.5 text-white font-semibold shadow hover:bg-amber-600 transition">Try Free Module</a>
              <a href="#" className="inline-flex rounded-xl border border-slate-300 px-5 py-2.5 font-semibold hover:bg-white hover:shadow transition">Join Waitlist</a>
            </div>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-white p-6 shadow-sm">
            <div className="text-center">
              <div className="text-5xl">🎸</div>
              <div className="mt-2 font-semibold">Course Preview Card</div>
              <div className="text-sm text-slate-600">Replace with thumbnail or teaser video</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Simple monthly plans</h2>
          <p className="mt-2 text-slate-600">Cancel anytime. Upgrade or switch instruments whenever you like.</p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {tiers.map((t) => (
              <div key={t.name} className={`relative rounded-2xl border ${t.popular ? 'border-indigo-300 ring-1 ring-indigo-200' : 'border-slate-200'} bg-white p-6 shadow-sm hover:shadow-md transition`}>
                {t.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-700 px-3 py-1 text-xs font-semibold text-white shadow">Most Popular</div>
                )}
                <div className="text-sm text-slate-500">{t.name}</div>
                <div className="mt-1 text-3xl font-extrabold">{t.price}</div>
                <div className="mt-1 text-sm text-slate-600">{t.blurb}</div>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-indigo-700" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a href="#book" className="mt-6 inline-flex w-full justify-center rounded-xl bg-indigo-700 px-4 py-2.5 text-white font-semibold hover:bg-indigo-800 transition">{t.cta}</a>
              </div>
            ))}
          </div>
          <div id="referral" className="mt-6 rounded-xl border border-dashed border-indigo-300 bg-indigo-50 px-4 py-3 text-sm text-indigo-900">
            Refer a friend and you both get $25 off your next month 🎁
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">What families are saying</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {[1,2,3].map((i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="text-sm italic">“RMT helped my child love music again. The Zoom format is so convenient and the teachers are wonderful!”</div>
                <div className="mt-4 text-sm font-semibold">— Parent, Piano</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Directors CTA */}
      <section id="directors" className="bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-16 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight">For Band & Choir Directors</h2>
            <p className="mt-2 text-slate-600">Private lessons, masterclasses, festival prep, accompaniment, and sectional support. Plug our team into your program and lighten your load.</p>
            <div className="mt-6 flex gap-3">
              <a href="#" className="inline-flex rounded-xl bg-slate-900 px-5 py-2.5 text-white font-semibold shadow hover:bg-slate-800 transition">View Services</a>
              <a href="#" className="inline-flex rounded-xl border border-slate-300 px-5 py-2.5 font-semibold hover:bg-white hover:shadow transition">Request a Call</a>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm grid grid-cols-2 gap-4">
            {[
              "Private Lessons",
              "Masterclasses",
              "Accompaniment",
              "Festival Prep",
            ].map((tag) => (
              <div key={tag} className="rounded-xl border border-slate-200 p-4 text-sm font-medium text-slate-700 bg-slate-50">{tag}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking */}
      <section id="book" className="bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-16 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-sm font-semibold mb-2">Step 1 — Quick Info</div>
            <form className="grid grid-cols-1 gap-3">
              <input className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Student name" />
              <input className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Parent email" />
              <select className="rounded-xl border border-slate-300 px-3 py-2">
                <option>Instrument</option>
                {instruments.map((i) => (
                  <option key={i.name}>{i.name}</option>
                ))}
              </select>
              <textarea className="rounded-xl border border-slate-300 px-3 py-2" placeholder="Goals or experience (optional)" rows={3} />
              <button type="button" className="mt-2 inline-flex justify-center rounded-xl bg-indigo-700 px-4 py-2.5 text-white font-semibold hover:bg-indigo-800 transition">Continue to Pick a Time</button>
            </form>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm grid place-items-center">
            <div className="text-center">
              <div className="text-5xl">🗓️</div>
              <div className="mt-2 font-semibold">Scheduler Placeholder</div>
              <div className="text-sm text-slate-600">Embed Calendly or your scheduler here</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">FAQs</h2>
          <div className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {faqs.map((item, idx) => (
              <div key={item.q} className="p-5">
                <button onClick={() => setOpen(open === idx ? null : idx)} className="flex w-full items-center justify-between text-left">
                  <span className="font-semibold">{item.q}</span>
                  <span className={`ml-4 inline-flex h-6 w-6 items-center justify-center rounded-full border ${open===idx ? 'rotate-45' : ''} transition`}>+</span>
                </button>
                {open === idx && (
                  <p className="mt-3 text-sm text-slate-700">{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-10 grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="font-semibold">RMT Music & Fine Art</div>
            <p className="mt-2 text-slate-600">Zoom‑based private lessons for voice, piano, guitar, and band/orchestra.</p>
          </div>
          <div>
            <div className="font-semibold">Quick Links</div>
            <ul className="mt-2 space-y-1">
              <li><a href="#instruments" className="hover:text-indigo-700">Instruments</a></li>
              <li><a href="#pricing" className="hover:text-indigo-700">Pricing</a></li>
              <li><a href="#book" className="hover:text-indigo-700">Book a Trial</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Contact</div>
            <ul className="mt-2 space-y-1 text-slate-600">
              <li>Email: hello@rmtmusic.com</li>
              <li>Phone: (555) 123-4567</li>
              <li>Social: @rmtmusic (IG/FB)</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-200 py-4 text-center text-xs text-slate-500">© {new Date().getFullYear()} RMT Music & Fine Art. All rights reserved.</div>
      </footer>
    </div>
  );
}
