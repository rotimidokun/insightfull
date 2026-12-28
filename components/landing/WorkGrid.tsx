import Link from "next/link";
import { WorkCard } from "@/components/landing/WorkCard";
import {
  featuredWorkSlugs,
  getOrderedWorks,
  workPageSlugs,
  works,
} from "@/lib/works";

export function WorkGrid({
  featuredOnly = true,
  heading = "Selected work",
}: {
  featuredOnly?: boolean;
  heading?: string;
}) {
  const items = getOrderedWorks(featuredOnly ? featuredWorkSlugs : workPageSlugs);

  return (
    <section
      aria-label={heading}
      className="px-[clamp(20px,3.7vw,64px)] py-16"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h2 className="m-0 font-display text-[clamp(34px,5vw,72px)] leading-[1.1] font-bold text-paper">
          {heading}
        </h2>
        {featuredOnly && (
          <Link
            href="/work"
            className="font-display text-lg text-[#8c8c8c] transition-colors hover:text-paper hover:underline"
          >
            View all {works.length} projects →
          </Link>
        )}
      </div>

      <ul className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
        {items.map((work, index) => (
          <WorkCard
            key={work.slug}
            work={work}
            priority={index < 2}
            grayscale={featuredOnly}
          />
        ))}
      </ul>
    </section>
  );
}
