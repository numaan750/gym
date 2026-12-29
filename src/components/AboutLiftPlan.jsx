import Image from "next/image";
import Link from "next/link";
import { FaApple } from "react-icons/fa";

export default function AboutLiftPlan({ copy, appStoreUrl }) {
  return (
    <section id="download" className="w-full bg-[#111111] pt-[50px] text-white">
      <div className="mycontainer flex flex-col items-center text-center">
        <h2 className="text-[28px] font-black uppercase leading-[1.15] tracking-[-0.02em] sm:text-[34px] lg:text-[48px]">
          {copy.title}<span className="text-[#AB0404]">.</span>
        </h2>
        <p className="mt-[16px] max-w-full text-[16px] leading-[23px] text-white/70 sm:text-[18px] sm:leading-[27px] lg:text-[22px] lg:leading-[29px]">
          {copy.description}
        </p>

        <Link
          href={appStoreUrl}
          target="_blank"
          aria-label={copy.buttonAria}
          className="relative mt-[24px] inline-flex items-center justify-center gap-2 text-center rounded-full bg-white/10 px-5 py-3 text-sm font-semibold shadow-lg shadow-black/10 backdrop-blur-xl transition-colors before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:p-px before:content-[''] before:bg-[linear-gradient(to_bottom_right,rgba(255,255,255,0.6),rgba(255,255,255,0.03)_50%,rgba(255,255,255,0.6))] before:[mask-image:linear-gradient(#000,#000),linear-gradient(#000,#000)] before:[mask-clip:content-box,border-box] before:[mask-composite:exclude] hover:bg-white/20 lg:px-6"
        >
          <FaApple aria-hidden="true" className="h-4 w-4 shrink-0" />
          {copy.button}
        </Link>
        <p className="mt-3 text-sm text-white/75">{copy.note}</p>
      </div>

      <div className="mycontainer pt-[28px] lg:pt-[48px]">
        <Image
          src="/home-images/About-liftplan.png"
          alt={copy.imageAlt}
          width={2060}
          height={1010}
          sizes="(min-width: 1600px) 1440px, 90vw"
          className="block h-auto w-full"
        />
      </div>
    </section>
  );
}
