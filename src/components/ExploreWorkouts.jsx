import Image from "next/image";
import Link from "next/link";

export default function ExploreWorkouts({ copy, appStoreUrl }) {
  return (
    <section id="explore" className="w-full bg-[#111111] py-[50px] text-white">
      <div className="mycontainer text-center">
        <h2 className="text-[28px] font-black uppercase leading-[1.15] tracking-[-0.02em] sm:text-[34px] lg:text-[48px]">
          {copy.title}<span className="text-[#FF6B6B]">.</span>
        </h2>
        <p className="mx-auto mt-[14px] max-w-[790px] text-[16px] leading-[23px] text-white/80 sm:text-[18px] sm:leading-[27px] lg:mt-[16px] lg:text-[22px] lg:leading-[29px]">
          {copy.description}
        </p>
      </div>

      <ul className="mycontainer flex flex-wrap justify-center gap-[24px] pt-[28px] lg:pt-[48px]">
        {copy.items.map(({ label, title, text, image, alt }) => (
          <li
            key={title}
            className="w-full overflow-hidden rounded-[20px] border border-[#3B3536] bg-[#1D1B1B] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
          >
            <Link
              href={appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${copy.appStoreAria} ${title}`}
              className="block h-full transition-colors duration-300 hover:bg-[#222222] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF6868]"
            >
              <Image
                src={image}
                alt={alt}
                width={686}
                height={466}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 45vw, 90vw"
                className="h-auto w-full"
              />

              <div className="p-[20px] lg:p-[24px]">
                <p className="text-[13px] font-bold uppercase leading-[18px] tracking-[0.1em] text-[#FF6B6B]">
                  {label}
                </p>
                <h3 className="mt-[10px] text-[20px] font-bold leading-[1.2] lg:text-[22px] xl:text-[26px]">
                  {title}
                </h3>
                <p className="mt-[14px] text-[16px] leading-[23px] text-white/75 xl:text-[18px] xl:leading-[25px]">
                  {text}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
