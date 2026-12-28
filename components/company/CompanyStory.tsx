import { companyHeadline, storyParagraphs } from "@/lib/company";

export function CompanyStory() {
  return (
    <section className="px-[clamp(20px,3.7vw,64px)] pt-12 pb-6">
      <h1 className="m-0 font-display text-[clamp(42px,8vw,136px)] leading-[1.06] font-bold text-paper">
        {companyHeadline[0]}
        <br />
        {companyHeadline[1]}
      </h1>

      <div className="mt-14 grid grid-cols-1 gap-x-16 gap-y-8 md:grid-cols-[1fr_1.6fr]">
        <h2 className="m-0 font-display text-[clamp(34px,5vw,72px)] leading-[1.1] font-bold text-paper">
          Our story
        </h2>

        <div className="space-y-5 font-body text-[clamp(16px,1.2vw,19px)] leading-[1.6] text-[#e5e5e5]">
          {storyParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
