import { Link } from "react-router-dom";
import { cn } from "@/utils/cn";
import { DOMAINS } from "@/data/legalDomains";
import { Container, SectionHeading, StarIcon, KenteDivider, Badge } from "@/components/ui";

export function Home() {
  return (
    <div>
      <Hero />
      <StatStrip />
      <DomainsSection />
      <HowItWorks />
      <WhySection />
      <DirectoryTeaser />
      <Faq />
      <FinalCta />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-jade-900 via-jade-950 to-night-950">
      <div className="absolute inset-0 bg-dotgrid opacity-50" />
      {/* glows */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-jade-500/20 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-40 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl" />

      <Container className="relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="animate-fade-up">
          <Badge className="bg-white/10 text-jade-100 ring-1 ring-white/15 backdrop-blur">
            <StarIcon className="h-3.5 w-3.5 text-gold-400" />
            First of its kind for Ghana 🇬🇭
          </Badge>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] text-white text-balance sm:text-5xl lg:text-6xl">
            Know your rights.{" "}
            <span className="bg-gradient-to-r from-gold-300 to-gold-500 bg-clip-text text-transparent">
              Anywhere in Ghana.
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-jade-100/80 text-pretty">
            Describe your situation in plain English. GHlex instantly explains your rights
            under Ghanaian law — in language anyone can understand — and connects you to free legal
            aid.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/assistant"
              className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 text-base font-bold text-jade-950 shadow-glow transition hover:bg-gold-400"
            >
              <StarIcon className="h-4 w-4" />
              Check My Rights
            </Link>
            <Link
              to="/directory"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-base font-bold text-white backdrop-blur transition hover:bg-white/10"
            >
              Find Legal Aid →
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-jade-100/70">
            <span className="inline-flex items-center gap-1.5">✅ 100% free</span>
            <span className="inline-flex items-center gap-1.5">🗣️ English </span>
            <span className="inline-flex items-center gap-1.5">📍 All 16 regions</span>
            <span className="inline-flex items-center gap-1.5">📚 6 areas of law</span>
          </div>
        </div>

        <HeroPreview />
      </Container>
      <KenteDivider />
    </section>
  );
}

function HeroPreview() {
  return (
    <div className="relative animate-fade-up [animation-delay:120ms]">
      <div className="animate-floaty rounded-3xl border border-white/15 bg-white/95 p-5 shadow-2xl shadow-black/40">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-jade-600 to-jade-800">
              <StarIcon className="h-4 w-4 text-gold-400" />
            </div>
            <span className="font-display font-extrabold text-slate-900">
              GH<span className="text-jade-600">lex</span>
            </span>
          </div>
          <span className="rounded-full bg-jade-100 px-2.5 py-1 text-[11px] font-bold text-jade-700">
            ● Live
          </span>
        </div>

        <div className="mt-4 rounded-2xl bg-slate-100 p-3 text-sm text-slate-700">
          <span className="font-semibold text-slate-900">You:</span> “My landlord locked my room
          and seized my things because rent was one week late…”
        </div>

        <div className="mt-3 rounded-2xl border border-amber-200 bg-amber-50 p-3">
          <div className="flex items-center gap-2">
            <span className="text-lg">🏠</span>
            <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[11px] font-bold text-white">
              Tenancy & Housing
            </span>
            <span className="ml-auto text-[11px] font-bold text-amber-700">94%</span>
          </div>
          <p className="mt-2 text-sm font-semibold text-slate-800">
            This is illegal under the Rent Act, 1963 (Act 220).
          </p>
          <p className="mt-1 text-xs text-slate-600">
            A landlord cannot evict you or seize your belongings without a court order. Locking you
            out is an offence.
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-jade-700 ring-1 ring-jade-200">
              ⬇️ PDF
            </span>
            <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-jade-700 ring-1 ring-jade-200">
              💬 WhatsApp
            </span>
          </div>
        </div>
      </div>
      {/* floating badge */}
      <div className="absolute -bottom-4 -left-4 hidden rounded-2xl border border-white/15 bg-white px-4 py-3 shadow-xl sm:block">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Free help</p>
        <p className="text-sm font-bold text-slate-900">Legal Aid Commission</p>
      </div>
    </div>
  );
}

function StatStrip() {
  const stats = [
    { value: "6", label: "Areas of Ghanaian law" },
    { value: "16", label: "Regions covered" },
    { value: "2", label: "Languages: EN" },
    { value: "100%", label: "Free to use" },
  ];
  return (
    <section className="border-b border-slate-100 bg-white">
      <Container className="grid grid-cols-2 gap-4 py-8 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-display text-3xl font-extrabold text-jade-700 sm:text-4xl">
              {s.value}
            </div>
            <div className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">{s.label}</div>
          </div>
        ))}
      </Container>
    </section>
  );
}

function DomainsSection() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Six areas of law"
          title="Tap a topic to see your rights"
          subtitle="GHlex covers the everyday legal situations that most affect Ghanaians — each linked to the relevant Ghanaian statute."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DOMAINS.map((d) => (
            <Link
              key={d.id}
              to={`/assistant?domain=${d.id}`}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-glow"
            >
              <div className={cn("absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r", d.theme.gradient)} />
              <div className="flex items-center justify-between">
                <span className={cn("grid h-12 w-12 place-items-center rounded-2xl text-2xl", d.theme.bgSoft)}>
                  {d.icon}
                </span>
                <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-bold", d.theme.chip)}>
                  {d.title}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">{d.short}</p>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-xs font-semibold text-slate-400">📖 {d.statute}</span>
                <span className={cn("text-sm font-bold transition group-hover:translate-x-0.5", d.theme.text)}>
                  Explore →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      icon: "✍️",
      title: "1. Describe it",
      text: "Tell GHlex what happened in your own words — English or Twi. No legal jargon needed.",
    },
    {
      icon: "🧠",
      title: "2. We explain",
      text: "GHlex identifies the area of law and gives you a plain-language summary of your rights and the statute behind them.",
    },
    {
      icon: "🤝",
      title: "3. Act & get help",
      text: "Follow practical next steps, export your summary to PDF or WhatsApp, and reach free legal aid near you.",
    },
  ];
  return (
    <section className="bg-gradient-to-b from-jade-50/60 to-transparent py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow="How it works" title="From confusion to clarity in seconds" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-soft"
            >
              <span className="absolute -top-3 right-5 font-display text-5xl font-black text-slate-100">
                {i + 1}
              </span>
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-jade-600 text-2xl text-white shadow">
                {s.icon}
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function WhySection() {
  const items = [
    {
      icon: "🌍",
      title: "Built for Ghana",
      text: "Grounded in Ghanaian statutes — Act 30, Act 220, Act 651, Act 732 and more — and the local realities of students and citizens.",
    },
    {
      icon: "🗣️",
      title: "In your language",
      text: "Legal information you can actually use, available in English so no one is left out by jargon.",
    },
    {
      icon: "💸",
      title: "Always free",
      text: "Lawyers are costly and mostly in cities. GHlex puts basic legal knowledge in everyone's pocket for free.",
    },
    {
      icon: "⚖️",
      title: "Empowering, not replacing",
      text: "GHlex informs and directs you. For your specific case, it points you to qualified legal-aid help.",
    },
  ];
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Why GHlex"
          title="Justice should not depend on who can afford a lawyer"
          subtitle="Most Ghanaians are unaware of rights they are legally entitled to — simply because no one told them. GHlex closes that information gap."
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-jade-900 shadow-soft">
              <img
                src="https://images.pexels.com/photos/31245742/pexels-photo-31245742.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1100&w=850"
                alt="A young Ghanaian woman reading in a library"
                loading="lazy"
                className="h-[340px] w-full object-cover sm:h-[420px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-jade-950/80 via-jade-950/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-display text-lg font-bold text-white">
                  Access to justice, for everyone.
                </p>
                <p className="text-sm text-jade-100/80">
                  From students at KNUST to rural communities.
                </p>
              </div>
            </div>
            {/* Floating stat card */}
            <div className="absolute -right-3 -top-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-glow sm:-right-5">
              <div className="font-display text-2xl font-extrabold text-jade-700">16</div>
              <div className="text-[11px] font-semibold text-slate-500">regions covered</div>
            </div>
          </div>

          {/* Items */}
          <div className="grid gap-4 sm:grid-cols-2">
            {items.map((it) => (
              <div key={it.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
                <div className="text-2xl">{it.icon}</div>
                <h4 className="mt-2 font-bold text-slate-900">{it.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{it.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function DirectoryTeaser() {
  const orgs = ["CHRAJ", "Legal Aid Commission", "FIDA Ghana", "DOVVSU"];
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-jade-800 to-night-950 p-8 sm:p-12">
          <div className="absolute inset-0 bg-dotgrid opacity-40" />
          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <Badge className="bg-white/10 text-gold-200 ring-1 ring-white/15">
                <StarIcon className="h-3 w-3" /> Free legal aid directory
              </Badge>
              <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl text-balance">
                Verified contacts across all 16 regions
              </h2>
              <p className="mt-3 max-w-lg text-jade-100/80">
                Find CHRAJ, the Legal Aid Commission, FIDA Ghana and DOVVSU offices near you —
                filter by region and organisation.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {orgs.map((o) => (
                  <span
                    key={o}
                    className="rounded-full bg-white/10 px-3 py-1.5 text-sm font-semibold text-white ring-1 ring-white/15"
                  >
                    {o}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex justify-end">
              <Link
                to="/directory"
                className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 text-base font-bold text-jade-950 shadow-glow transition hover:bg-gold-400"
              >
                Open the directory →
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Faq() {
  const items = [
    {
      q: "Is GHlex giving me legal advice?",
      a: "No. GHlex provides general legal information about your rights under Ghanaian law — it is not a substitute for a qualified lawyer. Always consult a legal practitioner for your specific case.",
    },
    {
      q: "Do I have to pay to use GHlex?",
      a: "No. GHlex is completely free. It also connects you to free legal-aid services such as CHRAJ, the Legal Aid Commission and FIDA Ghana.",
    },
    {
      q: "Which areas of law are covered?",
      a: "Six domains: arrest & detention, tenancy & housing, employment & labour, consumer rights, domestic violence, and student & academic rights.",
    },
  ];
  return (
    <section className="py-16 sm:py-20">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" />
        <div className="mt-8 space-y-3">
          {items.map((it) => (
            <details
              key={it.q}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-soft [&_summary]:cursor-pointer"
            >
              <summary className="flex items-center justify-between font-bold text-slate-900 marker:content-['']">
                {it.q}
                <span className="ml-4 text-jade-600 transition group-open:rotate-45">＋</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{it.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="pb-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-soft">
          <div className="absolute inset-x-0 top-0 h-1.5 kente-bar" />
          <StarIcon className="mx-auto h-8 w-8 text-gold-500" />
          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl text-balance">
            Don't let not-knowing cost you your rights
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-600">
            It takes less than a minute. Describe what happened and get a clear, free explanation of
            where you stand.
          </p>
          <Link
            to="/assistant"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-jade-600 px-7 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-jade-700"
          >
            <StarIcon className="h-4 w-4 text-gold-300" />
            Check My Rights — it's free
          </Link>
        </div>
      </Container>
    </section>
  );
}
