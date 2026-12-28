"use client";

import type { FormEvent } from "react";

export function ContactIntro() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const body = [...formData.entries()]
      .map(([key, value]) => `${key}: ${String(value)}`)
      .join("\n");
    window.location.href = `mailto:ola@insightfull.company?subject=${encodeURIComponent(
      "Project enquiry"
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="px-[clamp(20px,3.7vw,64px)] py-16">
      <h1 className="m-0 font-display text-[clamp(44px,9vw,150px)] leading-[1.06] font-bold text-paper">
        Got an idea or
        <br />a new project?
      </h1>

      <div className="mt-16 grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="m-0 font-display text-[clamp(34px,5vw,72px)] leading-[1.1] font-bold text-paper">
            Get in touch
          </h2>
          <p className="mt-6 font-display text-[clamp(22px,2.6vw,40px)] leading-[1.3] font-bold text-paper">
            <a
              href="mailto:ola@insightfull.company"
              className="break-words transition-opacity hover:opacity-75 hover:underline"
            >
              ola@insightfull.company
            </a>
            <br />
            <a
              href="tel:+2348036614674"
              className="transition-opacity hover:opacity-75 hover:underline"
            >
              +2348036614674
            </a>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-6">
          <label className="text-[15px] text-[#999]">
            Your name
            <input
              name="Name"
              required
              className="mt-1 block w-full border-0 border-b border-[#555] bg-transparent py-2.5 font-body text-[18px] text-paper focus:border-paper focus:outline-none"
            />
          </label>
          <label className="text-[15px] text-[#999]">
            Email address
            <input
              name="Email"
              type="email"
              required
              className="mt-1 block w-full border-0 border-b border-[#555] bg-transparent py-2.5 font-body text-[18px] text-paper focus:border-paper focus:outline-none"
            />
          </label>
          <label className="text-[15px] text-[#999]">
            Company or organisation
            <input
              name="Company"
              className="mt-1 block w-full border-0 border-b border-[#555] bg-transparent py-2.5 font-body text-[18px] text-paper focus:border-paper focus:outline-none"
            />
          </label>
          <label className="text-[15px] text-[#999]">
            What do you need?
            <input
              name="Need"
              className="mt-1 block w-full border-0 border-b border-[#555] bg-transparent py-2.5 font-body text-[18px] text-paper focus:border-paper focus:outline-none"
            />
          </label>
          <label className="text-[15px] text-[#999]">
            Tell us about your project
            <textarea
              name="Project"
              rows={4}
              className="mt-1 block w-full border-0 border-b border-[#555] bg-transparent py-2.5 font-body text-[18px] text-paper focus:border-paper focus:outline-none"
            />
          </label>
          <button
            type="submit"
            className="mt-2 cursor-pointer justify-self-start bg-paper px-9 py-4 font-display text-[20px] font-bold text-ink transition-opacity hover:opacity-85"
          >
            Send enquiry
          </button>
        </form>
      </div>
    </section>
  );
}
