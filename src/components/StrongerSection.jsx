"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FaDumbbell, FaRunning } from "react-icons/fa";
import { GiBiceps, GiWeightLiftingUp } from "react-icons/gi";

const workouts = [
  {
    title: "Full Body",
    text: "Train your whole body. Get stronger.",
    image: "/home-images/FULL-BODY.png",
    iconSvg: "/home-images/FULL-BODY.svg",
    isSide: true,
  },
  {
    title: "Bro Split",
    text: "Build muscle.lift heavy. get results",
    image: "/home-images/BRO-SPLIT.png",
    Icon: FaDumbbell,
  },
  {
    title: "Arnold Split",
    text: "Increase endurance. Push your limits.",
    image: "/home-images/ARNOLD-SPLIT.png",
    Icon: GiWeightLiftingUp,
  },
  {
    title: "Push Pull",
    text: "Get training. Build muscles.",
    image: "/home-images/PUSH-PULL.png",
    Icon: GiBiceps,
  },
  {
    title: "Upper Lower",
    text: "Discipline today. Dominate tomorrow.",
    image: "/home-images/UPPER-LOWER.png",
    Icon: FaRunning,
    isSide: true,
  },
];

// list is doubled so the loop never shows a gap
const cards = [...workouts, ...workouts];

// card position, counted from the center (0)
const positions = {
  "-3": "-translate-x-[299%] scale-[0.874]",
  "-2": "-translate-x-[205%] scale-[0.874]",
  "-1": "-translate-x-[106%] scale-100",
  0: "translate-x-0 scale-100",
  1: "translate-x-[106%] scale-100",
  2: "translate-x-[205%] scale-[0.874]",
  3: "translate-x-[299%] scale-[0.874]",
};

export default function StrongerSection() {
   // 2 = Arnold Split starts in the center
  const [active, setActive] = useState(2);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % cards.length);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="workouts"
      className="w-full py-[50px] text-white"
    >
      <div className="mycontainer text-center">
        <h2 className="text-[28px] font-black uppercase leading-[1.15] tracking-[-0.02em] sm:text-[34px] lg:text-[48px]">
          Stronger Everyday<span className="text-[#AB0404]">.</span>
        </h2>
        <p className="mx-auto mt-[14px] max-w-[790px] text-[16px] leading-[23px] text-white/70 sm:text-[18px] sm:leading-[27px] lg:mt-[16px] lg:text-[22px] lg:leading-[29px]">
          World- class equipment, elite coaching and the trainings that pushes
          you to be your best
        </p>
      </div>

           <div className="mt-[28px] w-full overflow-hidden lg:mt-[42px]">
        <ul className="grid items-center justify-items-center">
          {cards.map(({ title, text, image, Icon, iconSvg }, index) => {
            let offset = (index - active + cards.length) % cards.length;
            if (offset > cards.length / 2) offset -= cards.length;

            const hidden =
              offset > 0
                ? "translate-x-[390%] scale-[0.874] opacity-0"
                : "-translate-x-[390%] scale-[0.874] opacity-0";

            return (
              <li
                key={`${title}-${index}`}
                aria-hidden={index >= workouts.length}
                className={`relative col-start-1 row-start-1 w-[78vw] max-w-[300px] transition-all duration-700 ease-in-out lg:w-[341px] lg:max-w-none ${
                  positions[offset] ?? hidden
                }`}
              >
              <Image
                src={image}
                alt={`${title} workout`}
                width={682}
                height={960}
                sizes="(min-width: 1024px) 341px, 300px"
                className="h-auto w-full rounded-[20px]"
              />

              {/* bottom overlay + border */}
              <div className="absolute inset-0 rounded-[20px] border border-[#FFFFFF66] bg-gradient-to-t from-[#00000000] via-[#000000B2] via-30% to-transparent to-55%" />

              <span className="absolute right-[12px] top-[12px] flex h-[50px] w-[50px] items-center justify-center rounded-[12px] bg-[#AB0404]">
                {iconSvg ? (
                  <Image src={iconSvg} alt="" width={26} height={26} />
                ) : (
                  <Icon aria-hidden="true" className="h-[26px] w-[26px]" />
                )}
              </span>

              <div className="absolute inset-x-0 bottom-0 p-[20px] text-left">
                <h3 className="text-[20px] font-semibold uppercase leading-[1.2] lg:text-[22px]">
                  {title}
                </h3>
                <p className="mt-[8px] text-[16px] leading-[22px] text-white/70 lg:text-[18px] lg:leading-[29px]">
                  {text}
                </p>
              </div>
             </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
