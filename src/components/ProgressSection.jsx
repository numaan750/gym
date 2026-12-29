import Image from "next/image";
import { FaCircle } from "react-icons/fa";

const stats = [
  "Workout History",
  "Performance Stats",
  "Body Measurements",
  "Achievement & Milestones",
];

export default function ProgressSection() {
  return (
    <section id="progress" className="w-full bg-[#150406] pt-[50px] text-white">
      <div className="mycontainer text-center">
        <h2 className="text-[28px] font-black uppercase leading-[1.15] tracking-[-0.02em] sm:text-[34px] lg:text-[48px]">
          See Your Progress<span className="text-[#AB0404]">.</span>
        </h2>
        <p className="mx-auto mt-[14px] max-w-[660px] text-[16px] leading-[23px] text-white/70 sm:text-[18px] sm:leading-[27px] lg:mt-[16px] lg:text-[22px] lg:leading-[29px]">
          Track your workouts, performance and fitness milestones with detailed
          insights
        </p>
      </div>

      <div className="mycontainer flex flex-col-reverse items-center gap-[40px] md:flex-row md:justify-center md:gap-[10px] lg:gap-[90px] pt-[28px] lg:pt-[48px]">
        <Image
          src="/home-images/SEE-YOUR-progress.png"
          alt="Shoulder, back, belly and thigh progress points"
          width={860}
          height={912}
          sizes="(min-width: 1280px) 540px, (min-width: 1024px) 490px, (min-width: 768px) 360px, 90vw"
          className="h-auto w-full max-w-[430px] md:w-[360px] md:self-end lg:w-[430px] xl:w-[540px] xl:max-w-none lg:max-[68.75rem]:min-w-0 lg:max-[68.75rem]:max-w-none lg:max-[68.75rem]:flex-1"
        />

        <div className="w-full max-w-[390px] pt-[28px] md:w-[320px] md:pt-0 lg:w-[390px] xl:w-[500px] xl:max-w-[500px]">
          <h3 className="text-[20px] font-semibold uppercase leading-[1.2] lg:text-[22px]">
            Track Performance
          </h3>

          <ul className="mt-[20px] flex flex-col gap-[30px] rounded-[20px] bg-gradient-to-b from-[#FFFFFF1A] to-[#FFFFFF05] p-[24px] lg:p-[30px]">
            {stats.map((stat) => (
              <li key={stat} className="flex items-center gap-[14px]">
                <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#FF6B6B33]">
                  <FaCircle
                    aria-hidden="true"
                    className="h-[14px] w-[14px] text-[#FF6F6F]"
                  />
                </span>
                <span className="text-[16px] font-semibold leading-[22px] lg:text-[18px]">
                  {stat}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
