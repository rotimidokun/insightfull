import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getWorkBySlug, works } from "@/lib/works";
import { ProjectGallery } from "@/components/project/ProjectGallery";

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) {
    return { title: "Project — Insightfull Creative Company" };
  }
  return {
    title: `${work.title} — Insightfull Creative Company`,
    description: work.lead ?? work.category,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) {
    notFound();
  }

  const nextWork = work.nextSlug ? getWorkBySlug(work.nextSlug) : undefined;

  return (
    <section className="px-[clamp(20px,3.7vw,64px)] py-12">
      {/* Hero image or clean placeholder */}
      <div
        className={`relative aspect-[16/9] w-full overflow-hidden ${
          work.image
            ? work.contain
              ? "bg-white"
              : "bg-[#161616]"
            : "grid place-items-center bg-[#161616] text-[#777]"
        }`}
      >
        {work.image ? (
          work.contain ? (
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="relative aspect-[669/325] w-[85%]">
                <Image
                  src={work.image}
                  alt={work.alt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
            </div>
          ) : (
            <Image
              src={work.image}
              alt={work.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          )
        ) : (
          <span className="px-6 text-center font-display text-2xl text-[#777]">
            {work.title} — images coming soon
          </span>
        )}
      </div>

      {/* Split header: title + services on left, lead copy on right */}
      <div className="my-12 grid grid-cols-1 gap-x-16 gap-y-8 md:grid-cols-[1fr_1.6fr]">
        <div>
          <h1 className="m-0 font-display text-[clamp(38px,4.5vw,72px)] leading-[1.1] font-bold text-paper">
            {work.title}
          </h1>
          {(work.services?.length ?? 0) > 0 && (
            <p className="mt-4 font-body text-[15px] leading-[1.7] text-[#8c8c8c]">
              {work.services!.map((service, i) => (
                <span key={service}>
                  {service}
                  {i < work.services!.length - 1 && <br />}
                </span>
              ))}
            </p>
          )}
        </div>

        {work.lead && (
          <p className="m-0 font-body text-[clamp(21px,2.3vw,34px)] leading-[1.4] text-paper">
            {work.lead}
          </p>
        )}
      </div>

      {/* Follow-up editorial paragraphs */}
      {work.body && work.body.length > 0 && (
        <div className="my-16 ml-auto max-w-[720px] space-y-6 font-body text-[clamp(18px,1.5vw,21px)] leading-[1.6] text-[#e5e5e5]">
          {work.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      )}

      {/* Existing high-res case study gallery when available */}
      {work.gallery && work.gallery.length > 0 && (
        <div className="my-16">
          <ProjectGallery gallery={work.gallery} />
        </div>
      )}

      {/* Sequential next-project link */}
      {nextWork && (
        <Link
          href={`/work/${nextWork.slug}`}
          className="mt-16 block border-t border-[#333] pt-8 font-display text-[clamp(32px,4vw,60px)] leading-[1.15] font-bold text-paper transition-opacity hover:opacity-80 hover:underline"
        >
          <span className="mb-1 block font-body text-base font-normal text-[#8c8c8c]">
            Next project
          </span>
          {nextWork.title} →
        </Link>
      )}
    </section>
  );
}
