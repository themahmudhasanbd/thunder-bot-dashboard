import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  Bot,
  Check,
  CheckCircle2,
  ChevronRight,
  Database,
  Headset,
  Languages,
  MessageCircle,
  MousePointerClick,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  XCircle,
  Zap,
} from "lucide-react";
import { PublicNavbar, PublicFooter } from "@/components/PublicNav";
import LandingChatDemo from "@/components/LandingChatDemo";
import { Counter, Marquee, Reveal } from "@/components/landing-motion";

/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/70">
      {/* Aurora mesh + grain + drifting glow orbs */}
      <div aria-hidden className="aurora absolute inset-0" />
      <div aria-hidden className="grain absolute inset-0 opacity-40" />
      <div aria-hidden className="orb left-[6%] top-[8%] h-64 w-64 bg-brand-300/40" />
      <div aria-hidden className="orb right-[4%] top-[34%] h-80 w-80 bg-sky-300/30 [animation-delay:-7s]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div>
          <span className="anim-rise chip-gradient inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-brand-800 shadow-sm">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            বাংলায় কথা বলে · AI sales assistant for Messenger
          </span>
          <h1 className="anim-rise-1 mt-6 text-balance text-4xl font-bold tracking-[-0.02em] text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
            Turn Messenger chats into orders —{" "}
            <span className="text-gradient-brand">on autopilot.</span>
          </h1>
          <p className="anim-rise-2 mt-5 max-w-md text-lg leading-relaxed text-slate-600">
            Thunder Bot answers your Facebook Page instantly — বাংলায় বা English-এ —
            and takes cash-on-delivery orders while you sleep.
          </p>
          <div className="anim-rise-3 mt-8 flex flex-wrap gap-3">
            <Link
              href="/login"
              className="btn-lift inline-flex items-center gap-2 rounded-xl bg-brand-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-700/25 hover:bg-brand-800"
            >
              Start free
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/docs/getting-started"
              className="btn-lift inline-flex items-center gap-1.5 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-700 ring-1 ring-inset ring-slate-300 hover:bg-slate-50"
            >
              Read the docs
              <ChevronRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <dl className="anim-rise-3 mt-10 grid grid-cols-3 gap-6 border-t border-slate-200/80 pt-6">
            {[
              ["24/7", "Always replying"],
              ["বাংলা", "Bangla & English"],
              ["<1 min", "Median first reply"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="text-2xl font-bold tracking-tight text-slate-900">{v}</dt>
                <dd className="mt-1 text-xs text-slate-500">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="anim-rise-2 mx-auto w-full max-w-md lg:max-w-none">
          <LandingChatDemo />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const tickerItems = [
  "বাংলা + English",
  "COD orders",
  "Comment-to-DM",
  "Human handoff",
  "Product catalog",
  "Broadcasts",
  "No credit card",
  "24/7 AI replies",
  "Fashion & apparel",
  "Electronics",
  "Cosmetics",
  "Home & living",
];

function Ticker() {
  return (
    <section className="border-b border-slate-200/70 bg-white/80 py-4 backdrop-blur">
      <Marquee speed={38}>
        {tickerItems.map((t) => (
          <span key={t} className="mx-6 inline-flex items-center gap-6 whitespace-nowrap text-sm font-semibold text-slate-500">
            {t}
            <span className="text-brand-300">✦</span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const payBadges = [
  { label: "bKash", cls: "text-[#d11069] ring-[#f3c2da] bg-[#fdf0f6]" },
  { label: "Nagad", cls: "text-[#e07b00] ring-[#f6d9b8] bg-[#fef6ec]" },
  { label: "Rocket", cls: "text-[#7b2d8e] ring-[#ddc2e6] bg-[#f9f0fc]" },
  { label: "COD", cls: "text-emerald-700 ring-emerald-200 bg-emerald-50" },
];

const frictionKillers = ["No credit card required", "Free plan forever", "বাংলা support"];

function TrustStrip() {
  return (
    <section className="border-b border-slate-200/70 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
            Made for Bangladesh&apos;s Messenger sellers
          </p>
        </Reveal>
        <Reveal delay={90}>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <span className="text-xs font-medium text-slate-400">Pay your way:</span>
            {payBadges.map((p) => (
              <span
                key={p.label}
                className={`rounded-lg px-3 py-1.5 text-sm font-bold ring-1 ring-inset ${p.cls}`}
              >
                {p.label}
              </span>
            ))}
          </div>
        </Reveal>
        <Reveal delay={160}>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {frictionKillers.map((f) => (
              <span key={f} className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600">
                <Check className="h-4 w-4 text-emerald-600" strokeWidth={3} aria-hidden />
                {f}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const beforeItems = [
  "A customer asks “দাম কত?” at 2 AM — seen, answered next morning. She's already bought elsewhere.",
  "The same “price?” question, answered by you, all day, every day.",
  "“pp” comments pile up under your boosted post. Nobody follows up.",
];

const afterItems = [
  "Instant Bangla reply at 2 AM — price, delivery info, and a nudge to order.",
  "The AI handles the repeats; tricky chats go to your team with full context.",
  "Every “pp” comment gets a private DM with the product and price — automatically.",
];

function BeforeAfter() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">Why it matters</p>
          <h2 className="mt-2 max-w-xl text-3xl font-bold tracking-tight text-slate-900">
            Your inbox: before &amp; after
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            A typical night for a Messenger seller — and what changes when Thunder Bot is on duty.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <Reveal delay={80} className="h-full">
            <div className="h-full rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">Before</p>
              <h3 className="mt-2 text-xl font-bold text-slate-700">Missed messages, missed sales</h3>
              <ul className="mt-6 space-y-4">
                {beforeItems.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-[15px] leading-relaxed text-slate-600">
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-slate-300" aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={160} className="h-full">
            <div className="pulse-soft relative h-full overflow-hidden rounded-2xl border-2 border-brand-700 bg-brand-950 p-6 sm:p-8">
              <div aria-hidden className="auth-panel-texture absolute inset-0 opacity-30" />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-300">After</p>
                <h3 className="mt-2 text-xl font-bold text-white">Every chat answered, every order captured</h3>
                <ul className="mt-6 space-y-4">
                  {afterItems.map((a) => (
                    <li key={a} className="flex items-start gap-3 text-[15px] leading-relaxed text-brand-100">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const commentBullets = [
  {
    title: "Keyword triggers you control",
    body: "“price”, “pp”, “দাম” — or your own words. When a comment matches, the commenter gets a private DM instantly.",
  },
  {
    title: "Ad-aware replies",
    body: "Map each ad to its product, so the DM names the exact item the customer commented on — even across campaigns.",
  },
  {
    title: "Polite by design",
    body: "At most one DM per person per day, your own Page's comments are ignored, and every send is logged for you to audit.",
  },
];

function CommentToDM() {
  return (
    <section className="border-y border-slate-200/70 bg-[#f6f7f9]">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-24">
        <Reveal>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">Comment automation</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Turn comments into conversations that sell
            </h2>
            <p className="mt-3 max-w-lg text-slate-600">
              Someone types “pp” under your post at midnight. By 12:01 they have the price,
              the product, and a path to order — in their inbox, without you lifting a finger.
            </p>
            <ul className="mt-8 space-y-5">
              {commentBullets.map((c, i) => (
                <li key={c.title}>
                  <Reveal delay={i * 90} y={18}>
                    <div className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-700 text-white shadow-md shadow-brand-700/25">
                        <MousePointerClick className="h-4 w-4" aria-hidden />
                      </span>
                      <div>
                        <h3 className="text-[15px] font-semibold text-slate-900">{c.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">{c.body}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div aria-label="Comment to DM example" className="mx-auto w-full max-w-md">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-brand-900/5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Facebook comment</p>
              <div className="mt-3 flex items-start gap-3 rounded-xl bg-slate-50 p-3 ring-1 ring-inset ring-slate-200">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-300 text-sm font-bold text-slate-600">
                  র
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Rahim Uddin <span className="ml-1 font-normal text-slate-400">2m</span>
                  </p>
                  <p className="text-sm text-slate-700">pp</p>
                </div>
              </div>
              <div className="my-4 flex items-center gap-3" aria-hidden>
                <div className="dash-flow flex-1" />
                <span className="rounded-full bg-brand-700 px-3 py-1 text-[11px] font-semibold text-white">
                  auto-DM in seconds
                </span>
                <div className="dash-flow flex-1" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Private Messenger reply</p>
              <div className="mt-3 space-y-2.5 text-sm">
                <div className="max-w-[90%] rounded-2xl rounded-tl-md bg-slate-100 px-3.5 py-2.5 text-slate-900">
                  Thanks for your interest! 😊
                </div>
                <div className="ml-auto max-w-[90%] rounded-2xl rounded-tr-md bg-brand-700 px-3.5 py-2.5 text-white">
                  This is our best-selling watch — ৳২,৪৯৯ with cash on delivery. Want me to place
                  the order for you?
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const features = [
  {
    icon: MessageCircle,
    title: "Messenger automation",
    body: "Connect your Facebook Page and every incoming chat gets an instant, on-brand reply — day or night.",
  },
  {
    icon: Languages,
    title: "বাংলা & English AI replies",
    body: "The AI matches your customer's language automatically — fluent Bengali, fluent English, same personality.",
  },
  {
    icon: Database,
    title: "Product catalog",
    body: "Point Thunder Bot at your catalog and it recommends real products with real prices, never hallucinations.",
  },
  {
    icon: ShoppingBag,
    title: "COD orders",
    body: "Customers place cash-on-delivery orders right inside the chat. Order details land in your dashboard.",
  },
  {
    icon: Headset,
    title: "Human handoff",
    body: "When the AI can't help, it hands the chat to your team with full context — no repeated questions.",
  },
  {
    icon: Bot,
    title: "One dashboard",
    body: "Every workspace, page, conversation, and order in a single clean panel. Your team sees it all.",
  },
];

function Features() {
  return (
    <section id="features" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">Features</p>
          <h2 className="mt-2 max-w-xl text-3xl font-bold tracking-tight text-slate-900">
            Everything you need to sell on Messenger
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            One connection, and your Page starts behaving like your best salesperson — tireless,
            polite, and fluent in your customers&apos; language.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 90} y={20}>
              <div className="feature-card group h-full rounded-2xl border border-slate-200 bg-white p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100 transition-colors group-hover:bg-brand-700 group-hover:text-white">
                  <f.icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 text-base font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const steps = [
  {
    n: "1",
    title: "Connect your Facebook Page",
    body: "Link the Page in minutes. Thunder Bot starts listening to Messenger right away — nothing to install.",
  },
  {
    n: "2",
    title: "Add your catalog & train the AI",
    body: "Import your products, set the bot's persona, and add FAQs. It learns your business, your tone, your prices.",
  },
  {
    n: "3",
    title: "Let it sell while you sleep",
    body: "The AI answers, recommends, and takes COD orders 24/7. You only step in when it hands a chat to you.",
  },
];

function HowItWorks() {
  return (
    <section id="how" className="border-y border-slate-200/70 bg-[#f6f7f9]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">How it works</p>
          <h2 className="mt-2 max-w-xl text-3xl font-bold tracking-tight text-slate-900">
            Go live in minutes
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            No code, no hosting, no complicated setup. Three steps and your Page is selling.
          </p>
        </Reveal>
        <div className="relative mt-10 grid gap-4 md:grid-cols-3">
          <div aria-hidden className="dash-flow absolute left-0 right-0 top-10 hidden md:block" />
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 110} className="relative">
              <div className="relative h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-brand-700 text-base font-bold text-white shadow-md shadow-brand-700/25">
                  {s.n}
                </span>
                <h3 className="mt-4 text-base font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const stats = [
  { v: <span>৳0</span>, l: "to start — no credit card needed" },
  { v: <Counter to={10000} />, l: "messages / month on the Pro plan" },
  { v: <Counter to={1000} />, l: "products on the Pro plan" },
  { v: <span>24/7</span>, l: "AI replies, day and night" },
];

function StatBand() {
  return (
    <section className="relative overflow-hidden bg-brand-950">
      <div aria-hidden className="orb -left-24 top-0 h-72 w-72 bg-brand-500/25" />
      <div aria-hidden className="orb -right-20 bottom-0 h-80 w-80 bg-sky-400/20 [animation-delay:-7s]" />
      <div aria-hidden className="auth-panel-texture absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.l} delay={i * 90} y={18}>
              <div className="text-center">
                <dt className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{s.v}</dt>
                <dd className="mt-2 text-sm text-brand-200">{s.l}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const tiers = [
  {
    name: "Free",
    price: "৳0",
    period: "forever",
    tagline: "Try the bot on your Page.",
    features: ["100 messages / month", "30 conversations / month", "20 products", "1 Facebook Page"],
    cta: "Start free",
    highlighted: false,
  },
  {
    name: "Basic",
    price: "৳499",
    period: "/ month",
    tagline: "For growing stores.",
    features: ["2,000 messages / month", "500 conversations / month", "200 products", "3 Facebook Pages", "Human handoff queue"],
    cta: "Choose Basic",
    highlighted: true,
  },
  {
    name: "Pro",
    price: "৳1,499",
    period: "/ month",
    tagline: "For high-volume sellers.",
    features: ["10,000 messages / month", "2,000 conversations / month", "1,000 products", "10 Facebook Pages", "Priority support"],
    cta: "Choose Pro",
    highlighted: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">Pricing</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Simple plans that grow with you
          </h2>
          <p className="mt-3 text-slate-600">
            Start free. Upgrade when Messenger starts paying for itself.
          </p>
        </Reveal>
        <div className="mt-10 grid items-stretch gap-4 md:grid-cols-3">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 100} className="h-full">
              <div
                className={
                  t.highlighted
                    ? "shimmer-border relative flex h-full flex-col rounded-2xl bg-white p-7 shadow-xl shadow-brand-900/10 md:-my-3 md:py-10"
                    : "flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 transition-shadow hover:shadow-lg"
                }
              >
                {t.highlighted && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand-700 px-3.5 py-1 text-xs font-semibold text-white shadow-md">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-bold text-slate-900">{t.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{t.tagline}</p>
                <p className="mt-4">
                  <span className="text-4xl font-bold tracking-tight text-slate-900">{t.price}</span>
                  <span className="ml-1 text-sm text-slate-500">{t.period}</span>
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 ring-1 ring-inset ring-brand-100">
                        <Check className="h-3 w-3 text-brand-700" strokeWidth={3} aria-hidden />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/login"
                  className={
                    t.highlighted
                      ? "btn-lift mt-8 block rounded-xl bg-brand-700 px-4 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-brand-700/25 hover:bg-brand-800"
                      : "btn-lift mt-8 block rounded-xl bg-white px-4 py-3 text-center text-sm font-semibold text-brand-700 ring-1 ring-inset ring-slate-300 hover:bg-slate-50"
                  }
                >
                  {t.cta}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-slate-500">
            Pay online with bKash, Nagad, Rocket, or card — or manually via bKash with an
            &ldquo;I&apos;ve paid&rdquo; claim. Every payment gets an invoice and a receipt.{" "}
            <Link href="/docs/billing-payments" className="font-medium text-brand-700 hover:underline">
              Billing details
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const safetyFaq = [
  {
    q: "Will automation get my Page restricted?",
    a: "Thunder Bot talks to Facebook through Meta's official Messenger Platform APIs — the same webhooks and endpoints Meta documents for businesses. No password sharing, no unofficial browser plugins, no grey-area tricks. And you stay in control: every automation keeps an activity log, and you can disconnect a Page at any time.",
  },
  {
    q: "What if the AI says something wrong?",
    a: "You write the fallback reply it uses when it's unsure, and human handoff passes tricky chats to your team with the full conversation attached — so it asks for help instead of guessing.",
  },
  {
    q: "Will my customers get spammed?",
    a: "No. Broadcasts are throttled, comment auto-DMs go to each person at most once a day, and you can see everything the bot sent in your dashboard.",
  },
];

function SafeForPage() {
  return (
    <section className="border-t border-slate-200/70 bg-[#f6f7f9]">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/25">
                <ShieldCheck className="h-6 w-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">
                Safe for your Page
              </h2>
              <p className="mt-3 max-w-md leading-relaxed text-slate-600">
                Your Facebook Page is your business. Thunder Bot is built to protect it —
                official APIs only, throttled automation, and you in control at every step.
              </p>
            </div>
          </Reveal>
          <div className="space-y-3">
            {safetyFaq.map((f, i) => (
              <Reveal key={f.q} delay={i * 90} y={18}>
                <details className="group rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-sm transition-shadow hover:shadow-md">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-open:rotate-90" aria-hidden />
                  </summary>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const faqTeaser = [
  {
    q: "Which languages does the bot speak?",
    a: "Bengali (Bangla script and Roman Bangla like “dam koto?”) and English — it matches each customer's language automatically.",
  },
  {
    q: "How do my customers pay for orders?",
    a: "Thunder Bot creates cash-on-delivery orders in chat; the customer pays your rider in cash. Courier integrations available for delivery.",
  },
  {
    q: "Is it safe for my Facebook Page?",
    a: "Yes — Thunder Bot uses Meta's official Messenger APIs, never asks for your Facebook password, and every automation is throttled and logged. See the safety notes above.",
  },
  {
    q: "What happens when I hit my plan limits?",
    a: "You get a warning at 80% usage. At 100%, AI replies pause until you upgrade or the next billing cycle.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes — immediately, or at the end of your billing period with full access until then.",
  },
];

function FaqTeaser() {
  return (
    <section className="border-t border-slate-200/70 bg-white">
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:py-24">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-700">FAQ</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            Questions, answered
          </h2>
        </Reveal>
        <div className="mt-10 space-y-3">
          {faqTeaser.map((f, i) => (
            <Reveal key={f.q} delay={i * 70} y={16}>
              <details className="group rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-sm transition-shadow hover:shadow-md">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronRight className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-open:rotate-90" aria-hidden />
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
        <Reveal delay={100}>
          <div className="mt-8 text-center">
            <Link
              href="/docs/faq"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
            >
              Read all FAQs
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function FinalCta() {
  return (
    <section className="bg-white pb-20 pt-4">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-brand-950 px-6 py-16 text-center sm:px-12">
            <div aria-hidden className="auth-panel-texture absolute inset-0 opacity-40" />
            <div aria-hidden className="orb -left-20 -top-24 h-72 w-72 bg-brand-500/30" />
            <div aria-hidden className="orb -bottom-28 -right-16 h-80 w-80 bg-sky-400/20 [animation-delay:-7s]" />
            <div className="relative">
              <h2 className="mx-auto max-w-xl text-balance text-3xl font-bold tracking-tight text-white">
                Your customers are already on Messenger. Meet them there.
              </h2>
              <p className="mx-auto mt-3 max-w-md text-brand-200">
                Connect your Page today and let Thunder Bot handle the chats — you handle the growth.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/login"
                  className="btn-lift inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-brand-900 shadow-lg hover:bg-brand-50"
                >
                  Start free
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <Link
                  href="/docs"
                  className="btn-lift inline-flex items-center rounded-xl px-6 py-3 text-sm font-semibold text-white ring-1 ring-inset ring-white/25 hover:bg-white/10"
                >
                  Explore docs
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <PublicNavbar />
      <main>
        <Hero />
        <Ticker />
        <TrustStrip />
        <BeforeAfter />
        <CommentToDM />
        <Features />
        <HowItWorks />
        <StatBand />
        <Pricing />
        <SafeForPage />
        <FaqTeaser />
        <FinalCta />
      </main>
      <PublicFooter />
    </div>
  );
}
