"use client";

import { useState } from "react";
import { disciplines } from "@/lib/company";

export function CompanyServices() {
  const [activeId, setActiveId] = useState<string>(disciplines[0].id);
  const activeDiscipline =
    disciplines.find((d) => d.id === activeId) ?? disciplines[0];

  return (
    <section
      id="services"
      aria-label="What we do"
      className="px-[clamp(20px,3.7vw,64px)] py-16"
    >
      <div className="flex items-center justify-between text-sm text-[#aaa]">
        <span>What we do</span>
        <span>Five disciplines, one team</span>
      </div>

      {/* Desktop: interactive 2-column tabs */}
      <div className="mt-12 hidden grid-cols-[1fr_2fr] gap-12 lg:grid">
        <div role="tablist" aria-label="Disciplines" className="flex flex-col">
          {disciplines.map((discipline) => {
            const isActive = discipline.id === activeDiscipline.id;
            return (
              <button
                key={discipline.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(discipline.id)}
                className={`relative cursor-pointer py-2 pl-5 text-left font-display text-[32px] leading-[1.2] transition-colors ${
                  isActive
                    ? "text-paper"
                    : "text-[#777] hover:text-[#bbb]"
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-3.5 left-0 h-[18px] w-[8px] bg-paper"
                  />
                )}
                {discipline.title}
              </button>
            );
          })}
        </div>

        <ul
          role="tabpanel"
          aria-label={activeDiscipline.title}
          className="m-0 list-none p-0"
        >
          {activeDiscipline.items.map((item) => (
            <li
              key={item.title}
              className="grid grid-cols-2 gap-6 border-t border-[#333] py-7"
            >
              <h3 className="m-0 font-display text-[24px] leading-[1.2] font-normal text-paper">
                {item.title}
              </h3>
              <p className="m-0 font-body text-[16px] leading-[1.55] text-[#8c8c8c]">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile & tablet: stacked accordion */}
      <div className="mt-10 flex flex-col lg:hidden">
        {disciplines.map((discipline) => {
          const isOpen = discipline.id === activeId;
          return (
            <div key={discipline.id} className="border-t border-[#333] py-2">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setActiveId(isOpen ? "" : discipline.id)}
                className={`relative flex w-full cursor-pointer items-center justify-between py-3 pl-5 text-left font-display text-[26px] leading-[1.2] transition-colors ${
                  isOpen ? "text-paper" : "text-[#777]"
                }`}
              >
                {isOpen && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 left-0 h-[16px] w-[7px] -translate-y-1/2 bg-paper"
                  />
                )}
                {discipline.title}
              </button>
              {isOpen && (
                <ul className="m-0 list-none p-0 pb-4">
                  {discipline.items.map((item) => (
                    <li
                      key={item.title}
                      className="grid grid-cols-1 gap-2 border-t border-[#222] py-4"
                    >
                      <h3 className="m-0 font-display text-[20px] font-normal text-paper">
                        {item.title}
                      </h3>
                      <p className="m-0 font-body text-[15px] text-[#8c8c8c]">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
