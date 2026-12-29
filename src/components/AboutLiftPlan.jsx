import Image from "next/image";
import Link from "next/link";
import { FaApple } from "react-icons/fa";

export default function AboutLiftPlan() {
  return (
    <section id="download" className="w-full bg-[#111111] pt-[50px] text-white">
      <div className="mycontainer flex flex-col items-center text-center">
        <h2 className="text-[28px] font-black uppercase leading-[1.15] tracking-[-0.02em] sm:text-[34px] lg:text-[48px]">
          About LiftPlan<span className="text-[#AB0404]">.</span>
        </h2>
        <p className="mt-[16px] max-w-full text-[16px] leading-[23px] text-white/70 sm:text-[18px] sm:leading-[27px] lg:text-[22px] lg:leading-[29px]">
          Workout Planner is an all-in-one fitness app designed to make your
          fitness journey smarter, simpler, and more personalized. Whether you
          want to lose weight, build muscle, improve strength, or maintain an
          active lifestyle, our app helps you work toward your goals.
        </p>

        <h3 className="mt-[24px] text-[22px] font-semibold leading-[1.2] sm:text-[26px] lg:text-[32px]">
          Choose Your Platform
        </h3>

        <Link
          href="https://apps.apple.com/pk/app/gym-tracker-liftplan/id6783656833"
          target="_blank"
          aria-label="Download the LiftPlan app from the Apple App Store"
          className="relative mt-[24px] inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white/10 px-5 py-3 text-sm font-semibold shadow-lg shadow-black/10 backdrop-blur-xl transition-colors before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:p-px before:content-[''] before:bg-[linear-gradient(to_bottom_right,rgba(255,255,255,0.6),rgba(255,255,255,0.03)_50%,rgba(255,255,255,0.6))] before:[mask-image:linear-gradient(#000,#000),linear-gradient(#000,#000)] before:[mask-clip:content-box,border-box] before:[mask-composite:exclude] hover:bg-white/20 lg:px-6"
        >
          <FaApple aria-hidden="true" className="h-4 w-4 shrink-0" />
          DOWNLOAD APP
        </Link>
      </div>

      <div className="mycontainer pt-[28px] lg:pt-[48px]">
        <Image
          src="/home-images/About-liftplan.png"
          alt="LiftPlan app screens"
          width={2060}
          height={1010}
          sizes="(min-width: 1600px) 1440px, 90vw"
          className="block h-auto w-full"
        />
      </div>
    </section>
  );
}
