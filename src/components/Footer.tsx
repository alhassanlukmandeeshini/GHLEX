import { Link } from "react-router-dom";
import { Container } from "./ui";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden bg-night-950 text-slate-300">
      <div className="absolute inset-0 bg-dotgrid opacity-40" />
      <div className="kente-bar absolute inset-x-0 top-0 h-1.5" />
      <Container className="relative py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo variant="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Free, plain-language legal rights information for every Ghanaian —
              in English. Know your rights. Act with confidence.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-md bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-jade-200 ring-1 ring-white/10">
                SDG 16
              </span>
              <span className="rounded-md bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-gold-300 ring-1 ring-white/10">
                Ghana Digital Agenda
              </span>
            </div>
          </div>

          <FooterCol
            title="Platform"
            links={[
              { to: "/assistant", label: "Check My Rights" },
              { to: "/directory", label: "Legal Aid Directory" },
              { to: "/about", label: "About GHlex" },
              { to: "/about", label: "How It Works" },
            ]}
          />
          <FooterCol
            title="Free Help"
            links={[
              { to: "/directory", label: "CHRAJ" },
              { to: "/directory", label: "Legal Aid Commission" },
              { to: "/directory", label: "FIDA Ghana" },
              { to: "/directory", label: "DOVVSU" },
            ]}
          />
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Important
            </h4>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              GHlex provides general legal <strong className="text-slate-200">information</strong>,
              not legal <strong className="text-slate-200">advice</strong>, and does not replace a
              qualified lawyer. Contact details should be confirmed before visiting.
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Emergency: <a href="tel:191" className="font-semibold text-gold-300">191</a> (Police)
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} GHlex. A student project for access to justice in Ghana.</p>
          <p>Made for all 16 regions of Ghana 🇬🇭</p>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { to: string; label: string }[];
}) {
  return (
    <div>
      <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
        {title}
      </h4>
      <ul className="mt-4 space-y-2.5">
        {links.map((l, i) => (
          <li key={i}>
            <Link
              to={l.to}
              className="text-sm text-slate-400 transition hover:text-gold-300"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
