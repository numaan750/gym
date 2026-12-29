import Image from "next/image";

// middle image is taller than the side ones, same as the design
const images = [
  {
    src: "/home-images/ABOUT-US.png",
    alt: "Athlete doing cable fly",
    width: 434,
    height: 830,
    size: "flex-[217]",
  },
  {
    src: "/home-images/ABOUT-US-1.png",
    alt: "Athlete lifting a dumbbell",
    width: 496,
    height: 950,
    size: "flex-[248]",
  },
  {
    src: "/home-images/ABOUT-US-2.png",
    alt: "Athlete standing at sunset",
    width: 434,
    height: 830,
    size: "flex-[217]",
  },
];

export default function AboutUs() {
  return (
    <section id="about" className="w-full  py-[50px] text-white">
      <div className="mycontainer text-center">
        <h2 className="text-[28px] font-black uppercase leading-[1.15] tracking-[-0.02em] sm:text-[34px] lg:text-[48px]">
          About Us<span className="text-[#AB0404]">.</span>
        </h2>
        <p className="mx-auto mt-[14px] max-w-[1140px] text-[16px] leading-[23px] text-white/70 sm:text-[18px] sm:leading-[27px] lg:mt-[16px] lg:text-[22px] lg:leading-[29px]">
          We&apos;re on a mission to make fitness simpler, smarter, and
          accessible to everyone, empowering you to build healthy habits and
          achieve your personal fitness goals.
        </p>
      </div>

      <div className="mycontainer flex flex-col-reverse items-center lg:flex-row lg:justify-center pt-[28px] lg:pt-[48px] gap-10">
        <blockquote className="max-w-full text-center text-[16px] leading-[25px] text-white/80 sm:text-[18px] sm:leading-[27px] lg:w-[320px] lg:shrink-0 lg:text-[18px] lg:leading-[29px] xl:w-[380px] xl:text-[20px] xl:leading-[31px]">
          “At Workout Planner, we believe fitness should be simple,
          personalized, and accessible to everyone. Our mission is to empower
          individuals to take control of their health, build confidence, and
          achieve their fitness goals without unnecessary complexity.”
        </blockquote>

        <div className="flex w-full max-w-[760px] items-center gap-[10px] sm:gap-[20px] lg:min-w-0 lg:max-w-none lg:flex-1">
          {images.map(({ src, alt, width, height, size }) => (
            <div key={src} className={`min-w-0 ${size}`}>
              <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                sizes="(min-width: 1024px) 260px, 33vw"
                className="h-auto w-full rounded-[12px] sm:rounded-[20px]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
