import { cn } from "@/utils/cn";
import { StarIcon } from "./ui";

export function Logo({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const text = variant === "light" ? "text-white" : "text-slate-900";
  const sub = variant === "light" ? "text-jade-100/70" : "text-slate-500";

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-jade-600 to-jade-800 shadow-md ring-1 ring-jade-900/20">
        <StarIcon className="h-5 w-5 text-gold-400" />
        <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-gold-400 ring-2 ring-white" />
      </div>
      <div className="leading-none">
        <div className={cn("font-display text-xl font-extrabold tracking-tight", text)}>
          GH<span className="text-gold-500">lex</span>
        </div>
        <div className={cn("text-[10px] font-medium uppercase tracking-[0.15em]", sub)}>
          Ghana Legal Rights
        </div>
      </div>
    </div>
  );
}
