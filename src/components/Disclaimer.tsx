import { useEffect, useState } from "react";

export function Disclaimer() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      setShow(sessionStorage.getItem("ghlex-disclaimer") !== "dismissed");
    } catch {
      setShow(true);
    }
  }, []);

  if (!show) return null;

  return (
    <div className="relative z-[60] bg-jade-900 text-jade-50">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 text-xs sm:px-6 lg:px-8">
        <span className="hidden shrink-0 rounded-full bg-gold-500 px-2 py-0.5 font-bold text-jade-950 sm:inline">
          NOTE
        </span>
        <p className="flex-1 leading-relaxed">
          GHlex provides legal <strong className="text-gold-300">information</strong>, not legal
          <strong className="text-gold-300"> advice</strong>. Always confirm details and consult a
          qualified lawyer for your specific case.
        </p>
        <button
          onClick={() => {
            setShow(false);
            try {
              sessionStorage.setItem("ghlex-disclaimer", "dismissed");
            } catch {
              /* ignore */
            }
          }}
          className="shrink-0 rounded-md px-2 py-0.5 font-bold text-jade-50 transition hover:bg-white/10"
          aria-label="Dismiss notice"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
