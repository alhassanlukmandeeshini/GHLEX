import { Link } from "react-router-dom";
import { DOMAINS } from "@/data/legalDomains";
import { Container, SectionHeading, StarIcon, KenteDivider } from "@/components/ui";

const OBJECTIVES = [
  "A natural-language input interface in English.",
  "A classifier that identifies the relevant area of Ghanaian law across six domains.",
  "Plain-language summaries of your rights, referencing the applicable statute.",
  "A legal-aid referral module (CHRAJ, Legal Aid Commission, FIDA Ghana).",
  "Export your rights summary as a PDF or share it via WhatsApp.",
  "An interactive legal-aid directory covering all sixteen regions.",
  "Usability testing with students at KNUST.",
];

const PROBLEMS = [
  {
    icon: "📖",
    title: "Hidden rights",
    text: "Many citizens are unaware of rights under the Labour Act, Rent Act and Criminal Procedure Code.",
  },
  {
    icon: "💸",
    title: "Lawyers are costly",
    text: "Legal consultations are expensive and concentrated in urban centres, leaving rural areas underserved.",
  },
  {
    icon: "🌐",
    title: "Jargon & language",
    text: "Existing legal resources are technical and in formal English, which can make them hard to use.",
  },
  {
    icon: "🎓",
    title: "Student struggles",
    text: "University students regularly face tenancy, academic and employment disputes without accessible help.",
  },
];

const PHASES = [
  { p: "Phase 1", a: "Project setup, UI/UX wireframing & database schema design" },
  { p: "Phase 2", a: "Backend development & NLP module integration" },
  { p: "Phase 3", a: "Rights summary generation, PDF export & WhatsApp sharing" },
  { p: "Phase 4", a: "Legal-aid directory across all sixteen regions" },
  { p: "Phase 5", a: "User testing with 20 KNUST students & bug resolution" },
  { p: "Phase 6", a: "Final documentation, deployment & report" },
];

const STACK = [
  { group: "Frontend", items: ["React.js", "Tailwind CSS"] },
  { group: "Backend", items: ["Node.js", "Express.js"] },
  { group: "Database", items: ["PostgreSQL"] },
  { group: "NLP", items: ["Python", "NLP libraries"] },
  { group: "Auth", items: ["Firebase Authentication"] },
  { group: "Export", items: ["jsPDF"] },
  { group: "Design", items: ["Figma"] },
  { group: "Deploy", items: ["Vercel", "Render"] },
];

export function About() {
  return (
    <div className="bg-dotgrid-dark">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-jade-900 via-jade-950 to-night-950">
        <div className="absolute inset-0 bg-dotgrid opacity-50" />
        <Container className="relative py-16 text-center sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-jade-100 ring-1 ring-white/15">
            <StarIcon className="h-3 w-3 text-gold-400" /> About the project
          </span>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold text-white sm:text-5xl text-balance">
            A web-based legal rights platform for Ghanaian citizens
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-jade-100/80">
            GHlex aims to deliver instant, plain-language explanations of citizens' legal rights
            based on their described situations — with references to Ghanaian statutes and guidance
            on accessing free legal aid.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/assistant"
              className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-bold text-jade-950 transition hover:bg-gold-400"
            >
              <StarIcon className="h-4 w-4" /> Try the assistant
            </Link>
            <Link
              to="/directory"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              View legal aid directory
            </Link>
          </div>
        </Container>
        <KenteDivider />
      </section>

      {/* Problem */}
      <section className="py-16">
        <Container>
          <SectionHeading
            eyebrow="The problem"
            title="Why access to legal information matters"
            subtitle="The consequence of these challenges is that citizens are routinely deprived of rights to which they are legally entitled — simply because they are unaware those rights exist."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROBLEMS.map((p) => (
              <div key={p.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
                <div className="text-2xl">{p.icon}</div>
                <h3 className="mt-3 font-bold text-slate-900">{p.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{p.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Aim + objectives */}
      <section className="py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="rounded-3xl bg-gradient-to-br from-jade-700 to-night-950 p-8 text-white shadow-soft">
              <span className="text-xs font-semibold uppercase tracking-wider text-gold-300">Aim</span>
              <h3 className="mt-2 text-2xl font-bold text-balance">
                To design and develop a web-based legal rights information platform
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-jade-100/85">
                Providing instant, plain-language explanations of Ghanaian citizens' legal rights
                based on their described situations — with references to applicable statutes and
                guidance on accessing available legal-aid services.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-semibold">
                <span className="rounded-full bg-white/10 px-2.5 py-1">SDG 16</span>
                <span className="rounded-full bg-white/10 px-2.5 py-1">Ghana Digital Agenda</span>
                <span className="rounded-full bg-white/10 px-2.5 py-1">KNUST</span>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-900">Specific objectives</h3>
              <ul className="mt-4 space-y-2.5">
                {OBJECTIVES.map((o, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-jade-600 text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-slate-700">{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Scope */}
      <section className="py-16">
        <Container>
          <SectionHeading eyebrow="Scope" title="Six domains of Ghanaian law" />
          <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">
            {DOMAINS.map((d) => (
              <div key={d.id} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
                <span className="text-2xl">{d.icon}</span>
                <div>
                  <p className="font-bold text-slate-900">{d.title}</p>
                  <p className="text-xs font-medium text-slate-500">📖 {d.statute}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mx-auto mt-6 max-w-3xl rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
            <strong>Out of scope:</strong> GHlex does not provide case-specific legal advice, replace
            a qualified legal practitioner, offer legal representation, or integrate with court or
            government databases. This is communicated throughout the platform.
          </div>
        </Container>
      </section>

      {/* Methodology */}
      <section className="py-16">
        <Container>
          <SectionHeading
            eyebrow="Methodology"
            title="Agile, in two-week sprints"
            subtitle="The project follows the Agile methodology for iterative, incremental delivery of tested feature increments."
          />
          <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
            {PHASES.map((ph, i) => (
              <div
                key={ph.p}
                className={`flex items-center gap-4 p-5 ${i % 2 === 0 ? "bg-white" : "bg-slate-50/70"}`}
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-jade-600 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <p className="text-sm font-bold text-jade-700">{ph.p}</p>
                  <p className="text-sm text-slate-600">{ph.a}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Tech stack */}
      <section className="py-16">
        <Container>
          <SectionHeading eyebrow="Technology" title="Built with a modern stack" />
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {STACK.map((s) => (
              <div key={s.group} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {s.group}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {s.items.map((it) => (
                    <span key={it} className="rounded-md bg-jade-50 px-2 py-1 text-xs font-semibold text-jade-700 ring-1 ring-jade-100">
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* References */}
      <section className="py-16">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="References" title="Ghanaian statutes & sources" />
          <ul className="mt-8 space-y-2 text-sm text-slate-600">
            <li>• Republic of Ghana (1960). <em>Criminal Procedure Code</em> (Act 30).</li>
            <li>• Republic of Ghana (1963). <em>Rent Act</em> (Act 220).</li>
            <li>• Republic of Ghana (2003). <em>Labour Act</em> (Act 651).</li>
            <li>• Republic of Ghana (2007). <em>Domestic Violence Act</em> (Act 732).</li>
            <li>• Republic of Ghana (2012). <em>Consumer Protection Agency Act</em>.</li>
            <li>• Legal Aid Commission Ghana (2023). <em>Annual Report</em>.</li>
            <li>• United Nations (2015). <em>SDG 16: Peace, Justice and Strong Institutions</em>.</li>
          </ul>
        </Container>
      </section>
    </div>
  );
}
