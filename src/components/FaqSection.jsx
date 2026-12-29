"use client";

import { useState } from "react";
import Image from "next/image";
import { FiChevronUp } from "react-icons/fi";

export default function FaqSection({ copy }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index));
  };

  return (
    <section
      id="faq"
      className="w-full bg-gradient-to-b from-[#000000] to-[#666666] py-[50px] text-white"
    >
      <div className="mycontainer text-center">
        <h2 className="text-[28px] font-black uppercase leading-[1.15] tracking-[-0.02em] sm:text-[34px] lg:text-[48px]">
          {copy.title}<span className="text-[#AB0404]">.</span>
        </h2>
        <p className="mx-auto mt-[14px] max-w-[1100px] text-[16px] leading-[23px] text-white/70 sm:text-[18px] sm:leading-[27px] lg:mt-[16px] lg:text-[22px] lg:leading-[29px]">
          {copy.description}
        </p>
      </div>

      <div className="mycontainer flex flex-col items-center gap-[32px] pt-[24px] lg:flex-row lg:items-center lg:pt-[48px] xl:gap-[60px]">
        <ul className="flex w-full flex-col gap-[14px] lg:min-w-0 lg:flex-[631]">
          {copy.items.map(({ question, answer }, index) => {
            const isOpen = openIndex === index;

            return (
              <li
                key={question}
                className="rounded-t-[16px] border-b-[3px] border-[#AB0404] bg-[#111111]"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="flex min-h-[68px] w-full items-center justify-between gap-[16px] px-[18px] py-[16px] text-left text-[18px] font-medium leading-[22px] sm:px-[32px] lg:text-[20px]"
                >
                  <span>
                    {index + 1}. {question}
                  </span>
                  <FiChevronUp
                    aria-hidden="true"
                    className={`h-[28px] w-[28px] shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  id={`faq-answer-${index}`}
                  aria-hidden={!isOpen}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="px-[18px] pb-[32px] text-[16px] leading-[20px] sm:pl-[60px] sm:pr-[80px] lg:text-[18px] text-white/70">
                      {answer}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="w-full max-w-[508px] lg:min-w-0 lg:flex-[508]">
          <Image
            src="/home-images/FREQUENTLY-ASKED-QUESTIONS.png"
            alt={copy.imageAlt}
            width={862}
            height={963}
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="h-auto w-full rounded-[28px] border border-[#555555]"
          />
        </div>
      </div>
    </section>
  );
}
