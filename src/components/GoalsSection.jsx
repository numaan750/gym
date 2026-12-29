import Image from "next/image";
import { FaBolt, FaDumbbell, FaFire } from "react-icons/fa";
import { GiBiceps } from "react-icons/gi";

const goals = [
  { title: "Weight Loss", image: "/home-images/WEIGHT-LOSE.png", Icon: FaFire },
  { title: "Muscle Gain", image: "/home-images/MUSCLE-GAIN.png", Icon: GiBiceps },
  { title: "Body Toning", image: "/home-images/BODY-TONING.png", Icon: FaDumbbell },
  { title: "Endurance", image: "/home-images/ENDURANCE.png", Icon: FaBolt },
];

export default function GoalsSection() {
  return (
    <section
      id="plans"
      className="w-full bg-gradient-to-b from-[#000000] to-[#666666] py-[50px] text-white"
    >
      <div className="mycontainer text-center">
        <h2 className="text-[28px] font-black uppercase leading-[1.15] tracking-[-0.02em] sm:text-[34px] lg:text-[48px]">
          Your Goals, Your Way<span className="text-[#AB0404]">.</span>
        </h2>
        <p className="mx-auto mt-[14px] max-w-[790px] text-[16px] leading-[23px] text-white/70 sm:text-[18px] sm:leading-[27px] lg:mt-[16px] lg:text-[22px] lg:leading-[29px]">
          Explore your fitness goal and discover workouts designed to help you to
          achieve it.
        </p>
      </div>

      <ul className="mycontainer grid grid-cols-1 items-start gap-[16px] min-[480px]:grid-cols-2 lg:grid-cols-4 lg:gap-[20px] pt-[28px] lg:pt-[48px]">
        {goals.map(({ title, image, Icon }, index) => (
          <li
            key={title}
            className={`relative ${index % 2 === 1 ? "lg:mt-[80px]" : ""}`}
          >
            <Image
              src={image}
              alt={title}
              width={568}
              height={778}
              sizes="(min-width: 1024px) 25vw, (min-width: 480px) 50vw, 90vw"
              className="h-auto w-full rounded-[20px]"
            />

            {/* bottom overlay + border */}
            <div className="absolute inset-0 rounded-[20px] border border-[#555555] bg-gradient-to-t from-[#000000E6] via-[#000000CC] via-25% to-transparent to-50%" />

            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-[16px] px-[12px] pb-[22px] text-center">
              <Icon
                aria-hidden="true"
                className="h-[36px] w-[36px] text-[#FF4040] xl:h-[44px] xl:w-[44px]"
              />
              <h3 className="text-[20px] font-semibold uppercase leading-[1.2] lg:text-[18px] xl:text-[22px]">
                {title}
              </h3>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}