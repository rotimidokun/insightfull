import Link from "next/link";

const pageLinks = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Company", href: "/company" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  "Brand systems",
  "Visual language",
  "Motion visuals",
  "Storytelling",
  "Production",
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#333] px-[clamp(20px,3.7vw,64px)] pt-20 pb-8">
      <p className="m-0 font-body text-base text-[#8c8c8c]">
        Have a project in mind?
      </p>
      <Link
        href="/contact"
        className="block font-display text-[clamp(64px,13vw,220px)] leading-[1.05] font-bold italic text-paper transition-opacity hover:opacity-85 hover:underline"
      >
        Let’s talk.
      </Link>

      <div className="my-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="mb-2 font-body text-sm text-[#8c8c8c]">New business</p>
          <a
            href="mailto:ola@insightfull.company"
            className="my-1.5 block font-display text-[22px] leading-[1.2] font-bold break-words text-paper hover:underline"
          >
            ola@insightfull.company
          </a>
          <a
            href="tel:+2348036614674"
            className="my-1.5 block font-display text-[22px] leading-[1.2] font-bold text-paper hover:underline"
          >
            +2348036614674
          </a>
        </div>

        <div>
          <p className="mb-2 font-body text-sm text-[#8c8c8c]">Pages</p>
          {pageLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="my-1.5 block font-display text-[22px] leading-[1.2] font-bold text-paper hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div>
          <p className="mb-2 font-body text-sm text-[#8c8c8c]">Services</p>
          {serviceLinks.map((service) => (
            <Link
              key={service}
              href="/company#services"
              className="my-1.5 block font-display text-[22px] leading-[1.2] font-bold text-paper hover:underline"
            >
              {service}
            </Link>
          ))}
        </div>

        <div>
          <p className="mb-2 font-body text-sm text-[#8c8c8c]">Follow</p>
          <span className="my-1.5 block font-display text-[22px] leading-[1.2] font-bold text-paper">
            Instagram
          </span>
          <span className="my-1.5 block font-display text-[22px] leading-[1.2] font-bold text-paper">
            LinkedIn
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#333] pt-6 font-body text-sm text-[#888]">
        <span>© 2017–2027 Insightfull Creative Company</span>
        <span>Lagos, Nigeria · 6.45° N, 3.39° E</span>
        <a href="#top" className="text-[#aaa] hover:text-paper hover:underline">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
