import Image from "next/image";

const features = [
  {
    title: "Personalized Plans",
    text: "Get customized workout plans tailored to your fitness goals, experience level, and lifestyle. Train at your own pace and stay consistent.",
    image: "/home-images/PERSONALIZED-PLANS.png",
  },
  {
    title: "Muscle Builder",
    text: "Discover targeted strength-training exercises and muscle-building routines designed to help you grow stronger and improve your performance.",
    image: "/home-images/STEP-COUNTER.png",
  },
  {
    title: "Step Counter",
    text: "Track your daily steps, walking distance, and estimated calories burned. Stay active and build healthier habits every day to achieve your goal faster.",
    image: "/home-images/BMI-CALCULATOR.png",
  },
  {
    title: "BMI Calculator",
    text: "Calculate your Body Mass Index using your height and weight to better understand your weight category and set informed fitness goals.",
    image: "/home-images/MUSCLE-BUILDER.png",
  },
];

export default function FitnessFeatures() {
  return (
    <section id="features" className="w-full py-[50px] text-white bg-[#111111]">
      <div className="mycontainer text-center">
        <h2 className="text-[28px] font-black uppercase leading-[1.15] tracking-[-0.02em] sm:text-[34px] lg:text-[48px]">
          Explore Fitness Features<span className="text-[#AB0404]">.</span>
        </h2>
        <p className="mx-auto mt-[14px] max-w-[900px] text-[16px] leading-[23px] text-white/70 sm:text-[18px] sm:leading-[27px] lg:mt-[16px] lg:text-[22px] lg:leading-[29px]">
          Unlock powerful fitness tools, personalized workout plans, guided
          exercises, and advanced progress tracking to achieve your fitness
          goals with confidence.
        </p>
      </div>

      <ul className="mycontainer flex flex-col gap-[24px] min-[43.75rem]:gap-[52px] pt-[28px] lg:pt-[48px]">
        {features.map(({ title, text, image }, index) => {
          const isReverse = index % 2 === 1;

          // the line comes down from the image of the previous row
          const lineSide = isReverse
            ? "min-[43.75rem]:left-[90px] min-[43.75rem]:w-[76px] min-[43.75rem]:rounded-bl-[32px] min-[43.75rem]:border-l-[3px] md:left-[100px] md:w-[86px] lg:left-[120px] lg:w-[106px] xl:left-[139px] xl:w-[125px]"
            : "min-[43.75rem]:left-[474px] min-[43.75rem]:right-[90px] min-[43.75rem]:rounded-br-[32px] min-[43.75rem]:border-r-[3px] md:left-[518px] md:right-[100px] lg:left-[668px] lg:right-[120px] xl:left-[846px] xl:right-[139px]";

          return (
            <li
              key={title}
              className={`relative flex flex-col items-center gap-[20px] min-[43.75rem]:gap-[28px] md:gap-[32px] lg:gap-[52px] ${
                isReverse
                  ? "min-[43.75rem]:flex-row-reverse min-[43.75rem]:justify-between"
                  : "min-[43.75rem]:flex-row"
              }`}
            >
              {index > 0 && (
                <>
                  {/* mobile line */}
                  <span className="h-[36px] w-[3px] rounded-full bg-white min-[43.75rem]:hidden" />

                  {/* tablet and desktop curved line */}
                  <span
                    className={`absolute -top-[40px] bottom-1/2 hidden border-white min-[43.75rem]:block min-[43.75rem]:border-b-[3px] ${lineSide}`}
                  />
                </>
              )}

              <Image
                src={image}
                alt={title}
                width={556}
                height={556}
                sizes="(min-width: 1280px) 278px, 240px"
                className="h-auto w-[220px] shrink-0 sm:w-[240px] min-[43.75rem]:w-[180px] md:w-[200px] lg:w-[240px] xl:w-[278px]"
              />

              <div
                className={`max-w-[420px] text-center min-[43.75rem]:w-[250px] min-[43.75rem]:text-left md:w-[270px] lg:w-[360px] xl:w-[500px] xl:max-w-[500px] ${
                  isReverse
                    ? "min-[43.75rem]:ml-[178px] md:ml-[198px] lg:ml-[238px] xl:ml-[276px]"
                    : ""
                }`}
              >
                <h3 className="text-[20px] font-semibold uppercase leading-[1.2] lg:text-[22px]">
                  {title}
                </h3>
                <p className="mt-[12px] text-[16px] leading-[22px] text-white/70 lg:mt-[20px] lg:text-[18px] lg:leading-[29px]">
                  {text}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
