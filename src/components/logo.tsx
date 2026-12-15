import { business } from "@/lib/business";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" className="fill-night" />
      <path d="M36 8 16 36h13l-3 20 22-30H34z" className="fill-charge" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="size-8 shrink-0" />
      <span className="font-display text-lg font-bold leading-none tracking-tight">
        {business.name}
      </span>
    </span>
  );
}
