import { useMemo, useState } from "react";
import { cn } from "@/utils/cn";
import {
  OFFICES,
  ORG_META,
  ORG_TYPES,
  REGIONS,
} from "@/data/legalAidDirectory";
import { CONTACTS } from "@/data/contacts";
import type { OrgType } from "@/lib/types";
import { Container, SectionHeading, StarIcon } from "@/components/ui";

const NATIONAL = ["chraj", "legalAid", "fida", "dovvsu"];

export function Directory() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<string>("All");
  const [org, setOrg] = useState<OrgType | "All">("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OFFICES.filter((o) => {
      if (region !== "All" && o.region !== region) return false;
      if (org !== "All" && o.org !== org) return false;
      if (!q) return true;
      return (
        o.office.toLowerCase().includes(q) ||
        o.town.toLowerCase().includes(q) ||
        o.region.toLowerCase().includes(q) ||
        o.address.toLowerCase().includes(q) ||
        o.services.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [query, region, org]);

  return (
    <div className="bg-dotgrid-dark">
      <Container className="py-12 sm:py-16">
        <SectionHeading
          eyebrow="Legal Aid Directory"
          title="Free help, close to you"
          subtitle="Browse verified offices of Ghana's free legal-aid institutions across all sixteen regions. Filter by region or organisation, or search a town."
        />

        {/* National offices */}
        <div className="mx-auto mt-8 grid max-w-5xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {NATIONAL.map((id) => {
            const c = CONTACTS[id];
            if (!c) return null;
            return (
              <div key={id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
                <h4 className="text-sm font-bold text-slate-900">{c.short}</h4>
                <p className="mt-0.5 text-xs text-slate-500">{c.role}</p>
                {c.phone && (
                  <a href={`tel:${c.tel ?? c.phone}`} className="mt-2 block text-sm font-bold text-jade-700 hover:underline">
                    📞 {c.phone}
                  </a>
                )}
                {c.email && (
                  <a href={`mailto:${c.email}`} className="block truncate text-xs text-slate-500 hover:underline">
                    ✉️ {c.email}
                  </a>
                )}
              </div>
            );
          })}
        </div>

        {/* Filters */}
        <div className="mx-auto mt-8 max-w-5xl rounded-3xl border border-slate-200 bg-white p-5 shadow-soft">
          <div className="flex flex-col gap-4">
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                🔍
              </span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a town, office or service…"
                className="w-full rounded-full border border-slate-200 bg-slate-50 py-2.5 pl-11 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-jade-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-jade-500/30"
              />
            </div>

            {/* Org filter */}
            <div className="flex flex-wrap gap-2">
              <FilterChip active={org === "All"} onClick={() => setOrg("All")}>
                All organisations
              </FilterChip>
              {ORG_TYPES.map((t) => (
                <FilterChip key={t} active={org === t} onClick={() => setOrg(t)}>
                  {ORG_META[t].icon} {ORG_META[t].label}
                </FilterChip>
              ))}
            </div>

            {/* Region filter */}
            <div className="flex flex-wrap gap-1.5">
              <FilterChip small active={region === "All"} onClick={() => setRegion("All")}>
                All regions
              </FilterChip>
              {REGIONS.map((r) => (
                <FilterChip key={r.name} small active={region === r.name} onClick={() => setRegion(r.name)}>
                  {r.name}
                </FilterChip>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-5xl text-sm text-slate-500">
          Showing <span className="font-bold text-slate-900">{filtered.length}</span> office
          {filtered.length === 1 ? "" : "s"}
          {region !== "All" && ` in ${region}`}
        </div>

        {/* Results */}
        <div className="mx-auto mt-4 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((o) => {
            const meta = ORG_META[o.org];
            return (
              <div key={o.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
                <div className="flex items-center justify-between">
                  <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-bold", meta.tint)}>
                    {meta.icon} {o.org}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400">{o.region}</span>
                </div>
                <h4 className="mt-3 text-sm font-bold leading-snug text-slate-900">{o.office}</h4>
                <p className="mt-1 text-xs text-slate-500">📍 {o.address}</p>

                <div className="mt-3 space-y-1 text-xs">
                  {o.phone && (
                    <a href={`tel:${o.tel ?? o.phone}`} className="flex items-center gap-1.5 font-semibold text-jade-700 hover:underline">
                      📞 {o.phone}
                    </a>
                  )}
                  {o.email && (
                    <a href={`mailto:${o.email}`} className="block truncate text-slate-500 hover:underline">
                      ✉️ {o.email}
                    </a>
                  )}
                  {o.hours && <p className="text-slate-500">🕒 {o.hours}</p>}
                </div>

                <div className="mt-3 flex flex-wrap gap-1 border-t border-slate-100 pt-3">
                  {o.services.map((s) => (
                    <span key={s} className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="mx-auto mt-10 max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-soft">
            <div className="text-4xl">🗂️</div>
            <h3 className="mt-2 font-bold text-slate-900">No offices match your filters</h3>
            <p className="mt-1 text-sm text-slate-500">Try clearing the search or selecting “All”.</p>
            <button
              onClick={() => {
                setQuery("");
                setRegion("All");
                setOrg("All");
              }}
              className="mt-4 rounded-full bg-jade-600 px-5 py-2 text-sm font-bold text-white"
            >
              Reset filters
            </button>
          </div>
        )}

        <p className="mx-auto mt-8 max-w-3xl text-center text-xs text-slate-400">
          <StarIcon className="mb-0.5 inline h-3 w-3 text-gold-500" /> Contact details are
          representative and should be confirmed before visiting. In an emergency dial{" "}
          <a href="tel:191" className="font-semibold text-jade-700">191</a>.
        </p>
      </Container>
    </div>
  );
}

function FilterChip({
  children,
  active,
  onClick,
  small,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
  small?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border font-semibold transition",
        small ? "px-3 py-1 text-xs" : "px-3.5 py-1.5 text-sm",
        active
          ? "border-jade-600 bg-jade-600 text-white shadow-sm"
          : "border-slate-200 bg-white text-slate-600 hover:border-jade-300 hover:text-jade-700"
      )}
    >
      {children}
    </button>
  );
}
