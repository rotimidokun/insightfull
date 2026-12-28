import Link from "next/link";
import { NavLinks } from "@/components/layout/NavLinks";

export function Header() {
  return (
    <header className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-[clamp(20px,3.7vw,64px)] py-6">
      <Link
        href="/"
        aria-label="Insightfull home"
        className="shrink-0 font-display text-[28px] leading-[1.1] font-bold text-paper transition-opacity hover:opacity-85 hover:underline"
      >
        INSIGHTFULL
      </Link>
      <NavLinks />
    </header>
  );
}
