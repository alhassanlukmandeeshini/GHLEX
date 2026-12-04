import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { cn } from "@/utils/cn";
import { useAuth } from "@/context/AuthContext";
import { Logo } from "./Logo";
import { KenteDivider, StarIcon } from "./ui";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/assistant", label: "Get My Rights", end: false },
  { to: "/directory", label: "Find Legal Aid", end: false },
  { to: "/about", label: "About", end: false },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, signOut, user } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const isHome = location.pathname === "/";
  const solid = scrolled || !isHome || open;
  const linkBase = "relative text-sm font-semibold transition-colors";

  return (
    <div className="sticky top-0 z-50">
      <KenteDivider />
      <header
        className={cn(
          "transition-all duration-300",
          solid
            ? "bg-white/95 shadow-soft backdrop-blur"
            : "bg-transparent"
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" aria-label="GHlex home">
            <Logo variant={solid ? "dark" : "light"} />
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  cn(
                    linkBase,
                    solid ? "text-slate-600 hover:text-jade-700" : "text-white/85 hover:text-white",
                    isActive && (solid ? "text-jade-700" : "text-white")
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    {isActive && (
                      <span
                        className={cn(
                          "absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full",
                          solid ? "bg-gold-500" : "bg-gold-400"
                        )}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <span className="hidden rounded-full border border-slate-200 bg-white/80 px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm md:inline-flex">
                  Hi, {user?.name?.split(" ")[0] || "there"}
                </span>
                <button
                  onClick={signOut}
                  className="hidden rounded-full border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 md:inline-flex"
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link
                to="/signin"
                className="hidden items-center gap-1.5 rounded-full bg-gold-500 px-4 py-2 text-sm font-bold text-jade-950 shadow-sm transition hover:bg-gold-400 md:inline-flex"
              >
                <StarIcon className="h-3.5 w-3.5" />
                Sign in
              </Link>
            )}

            <Link
              to="/assistant"
              className="hidden items-center gap-1.5 rounded-full bg-jade-700 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-jade-600 md:inline-flex"
            >
              <StarIcon className="h-3.5 w-3.5" />
              Check My Rights
            </Link>

            <button
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "grid h-10 w-10 place-items-center rounded-lg lg:hidden",
                solid ? "text-slate-700 hover:bg-slate-100" : "text-white hover:bg-white/10"
              )}
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {open && (
          <div className="border-t border-slate-100 bg-white px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-1">
              {LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  className={({ isActive }) =>
                    cn(
                      "rounded-lg px-3 py-2.5 text-sm font-semibold",
                      isActive ? "bg-jade-50 text-jade-700" : "text-slate-600 hover:bg-slate-50"
                    )
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </div>
            {isAuthenticated ? (
              <button
                onClick={signOut}
                className="mt-3 flex items-center justify-center rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700"
              >
                Sign out
              </button>
            ) : (
              <Link
                to="/signin"
                className="mt-3 flex items-center justify-center gap-1.5 rounded-lg bg-gold-500 px-4 py-2.5 text-sm font-bold text-jade-950"
              >
                <StarIcon className="h-4 w-4" />
                Sign in
              </Link>
            )}
            <Link
              to="/assistant"
              className="mt-3 flex items-center justify-center gap-1.5 rounded-lg bg-jade-700 px-4 py-2.5 text-sm font-bold text-white"
            >
              <StarIcon className="h-4 w-4" />
              Check My Rights
            </Link>
          </div>
        )}
      </header>
    </div>
  );
}
