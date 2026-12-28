import Image from "next/image";
import Link from "next/link";
import type { Work } from "@/lib/works";

export function WorkCard({
  work,
  priority = false,
  grayscale = false,
}: {
  work: Work;
  priority?: boolean;
  grayscale?: boolean;
}) {
  const imageFilter = grayscale
    ? "grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-[1.02]"
    : "transition-transform duration-500 group-hover:scale-[1.02]";

  return (
    <li>
      <Link href={`/work/${work.slug}`} className="group block">
        <div
          className={`relative aspect-[4/3] overflow-hidden ${
            work.image ? (work.contain ? "bg-white" : "bg-[#161616]") : "grid place-items-center bg-[#161616] text-[#777]"
          }`}
        >
          {work.image ? (
            work.contain ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative aspect-[669/325] w-[85.44%] overflow-hidden">
                  <Image
                    src={work.image}
                    alt={work.alt}
                    fill
                    priority={priority}
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className={`object-cover ${imageFilter}`}
                  />
                </div>
              </div>
            ) : (
              <Image
                src={work.image}
                alt={work.alt}
                fill
                priority={priority}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className={`object-cover ${imageFilter}`}
              />
            )
          ) : (
            <span className="px-6 text-center font-display text-xl text-[#777]">
              {work.title}
            </span>
          )}
        </div>

        <h3 className="mt-3.5 font-display text-[24px] leading-[1.15] font-bold text-paper">
          {work.title}
        </h3>
        <p className="mt-1.5 font-body text-[15px] leading-[1.45] text-[#8c8c8c]">
          {work.category}
        </p>
      </Link>
    </li>
  );
}
