"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isNavActive, navLinks } from "@/lib/nav";

export function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="flex items-center gap-7">
      {navLinks.map((link) => {
        const isCurrent = isNavActive(link, pathname);
        return (
          <Link
            key={link.label}
            href={link.href}
            aria-current={isCurrent ? "page" : undefined}
            className={`font-display text-base leading-[1.1] font-bold text-paper transition-opacity hover:underline ${
              isCurrent ? "underline" : "hover:opacity-80"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
