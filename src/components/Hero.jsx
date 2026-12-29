import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const IMAGES = {
  background: "/home-images/hero-background.png",
  shadow: "/home-images/hero-backgrodun-shadow.png",
  athlete: "/home-images/Your-Fitness-YourPlan.png",
};

export default function Hero({ copy, appStoreUrl }) {
  return (
    <section className="relative isolate w-full overflow-hidden text-white lg:flex lg:min-h-[clamp(660px,64.6vw,850px)] lg:items-center">
      <Image
        src={IMAGES.background}
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <Image
        src={IMAGES.shadow}
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none -z-10 hidden object-cover object-left md:block"
      />

      <div className="mycontainer relative z-10 pt-25 sm:pt-32">
        <div className="max-w-[580px] lg:max-w-[520px] xl:max-w-[580px] min-[90rem]:max-w-[680px]">
          <span className="inline-flex items-center gap-[10px] rounded-full border border-[#AB0404] bg-[#150406] px-[18px] py-[8px] text-[10px] font-semibold leading-[16px] sm:px-[22px] sm:py-[10px] sm:text-[12px] min-[90rem]:text-[14px] min-[90rem]:leading-[26px]">
            <svg
              viewBox="0 0 16 24"
              aria-hidden="true"
              className="h-[22px] w-[15px] shrink-0 fill-[#AB0404]"
            >
              <path d="M7 0h9l-5 9h5L1 24l4-11H0z" />
            </svg>
            {copy.badge}
          </span>

          <h1 className="mt-[20px] md:mt-[32px] text-[32px] font-black uppercase leading-[1] tracking-[-0.02em] min-[25rem]:text-[40px] sm:text-[56px] xl:text-[66px] min-[90rem]:text-[80px]">
            <span className="block bg-gradient-to-b from-white from-40% to-[#3F3F3F] bg-clip-text text-transparent">
              {copy.titleFirst}
            </span>{" "}
            <span className="block bg-gradient-to-b from-[#FF4040] from-30% to-[#230000] bg-clip-text text-transparent">
              {copy.titleSecond}
            </span>
          </h1>

          <p className="mt-[20px] max-w-[580px] text-[16px] leading-[26px] text-white/70 sm:text-[20px] sm:leading-[30px] xl:text-[24px] xl:leading-[34px] min-[90rem]:mt-[32px] min-[90rem]:text-[30px] min-[80rem]:leading-[39px]">
            {copy.description}
          </p>

          <Link
            href={appStoreUrl}
            target="_blank"
            aria-label={copy.buttonAria}
            className="mt-[20px] inline-flex h-[40px] items-center gap-[12px] rounded-full bg-[#AB0404] px-[30px] text-[16px] font-medium uppercase transition-colors hover:bg-[#c50808] min-[90rem]:mt-[32px] min-[90rem]:h-[50px] min-[90rem]:px-[30px] min-[90rem]:text-[16px]"
          >
            {copy.button}
            <FiArrowRight
              aria-hidden="true"
              className="h-[20px] w-[20px] shrink-0"
            />
          </Link>
        </div>
      </div>
      <div className="pointer-events-none relative ml-auto mt-8 aspect-square w-full max-w-[720px] lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:h-full lg:w-[52%] lg:max-w-none min-[90rem]:right-[calc((100vw-1440px)/2)] min-[90rem]:w-[750px]">
        <Image
          src={IMAGES.athlete}
          alt={copy.imageAlt}
          fill
          preload
          sizes="(min-width: 1440px) 750px, (min-width: 1024px) 52vw, 100vw"
          className="object-contain object-right-bottom"
        />
      </div>
    </section>
  );
}
