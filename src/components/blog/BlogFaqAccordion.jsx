"use client";

import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

export default function BlogFaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  if (!items?.length) return null;

  return (
    <section className="mt-10 overflow-hidden rounded-[20px] border border-white/10 bg-[#111111]">
      <h2 className="border-b border-white/10 px-5 py-5 text-[22px] font-black sm:px-6 sm:text-[26px]">
        Frequently Asked Questions
        <span className="text-[#FF6868]">.</span>
      </h2>
      <div>
        {items.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={`${item.question}-${index}`}
              className="border-b border-white/10 last:border-b-0"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${index}`}
                onClick={() =>
                  setOpenIndex((current) => (current === index ? null : index))
                }
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-[15px] font-bold leading-6 text-white transition-colors hover:text-[#FF6868] sm:px-6 sm:text-[17px]"
              >
                <span>{item.question}</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#AB0404]/50 bg-[#AB0404]/10 text-[#FF6868]">
                  <FiChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </span>
              </button>
              <div
                id={`faq-answer-${index}`}
                className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="min-h-0">
                  <div
                    className="faq-answer px-5 pb-5 text-[15px] leading-7 text-white/75 sm:px-6 sm:text-[16px]"
                    dangerouslySetInnerHTML={{ __html: item.answer }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
