import { FaStar, FaUser } from "react-icons/fa";

const reviews = [
  {
    name: "Jessica Miller",
    text: "I love how simple and organized everything is. The step counter and personalized workouts keep me motivated to stay active throughout the day. Highly Recommended!",
  },
  {
    name: "Michael Anderson",
    text: "This app has completely changed the way I work out. The personalized plans make it easy to stay consistent, and I love tracking my progress every day.",
    featured: true,
  },
  {
    name: "Daniel Wilson",
    text: "The muscle builder feature is fantastic! I can focus on specific muscle groups and follow structured workouts without having to plan everything myself.",
  },
];

export default function UsersFeedback() {
  return (
    <section id="reviews" className="w-full py-[50px] text-white">
      <div className="mycontainer text-center">
        <h2 className="text-[28px] font-black uppercase leading-[1.15] tracking-[-0.02em] sm:text-[34px] lg:text-[48px]">
          Users Feedback<span className="text-[#AB0404]">.</span>
        </h2>
        <p className="mx-auto mt-[14px] max-w-[900px] text-[16px] leading-[23px] text-white/70 sm:text-[18px] sm:leading-[27px] lg:mt-[16px] lg:text-[22px] lg:leading-[29px]">
          See how workout planner is helping people reach their fitness goal.
        </p>
      </div>

      <ul className="mycontainer grid grid-cols-1 items-start gap-[24px] pt-[32px] sm:grid-cols-2 md:grid-cols-2 lg:flex lg:gap-[30px] lg:pt-[48px]">
        {reviews.map(({ name, text, featured }) => (
          <li
            key={name}
            className={`relative mx-auto w-full max-w-[440px] pr-[20px] pt-[70px] sm:last:col-span-2 sm:last:max-w-[calc(50%-12px)] lg:mx-0 lg:max-w-none lg:min-w-0 lg:last:max-w-none ${
              featured ? "lg:flex-[684]" : "lg:mt-[40px] lg:flex-[577]"
            }`}
          >
            {/* red card at the back */}
            <div className="absolute bottom-[90px] left-[26px] right-0 top-[70px] rounded-[60px] bg-[#FF6F6F]" />

            <div className="relative mt-[20px]">
              <span
                className={`absolute left-1/2 z-20 flex -translate-x-1/2 items-center justify-center rounded-full bg-[#E5E5E5] text-[#555555] ${
                  featured
                    ? "-top-[55px] h-[100px] w-[100px] xl:h-[110px] xl:w-[110px]"
                    : "-top-[45px] h-[80px] w-[80px]"
                }`}
              >
                <FaUser aria-hidden="true" className="h-[44%] w-[44%]" />
              </span>

              <div
                className={`rounded-t-[60px] bg-white px-[20px] text-center ${
                  featured ? "pt-[60px] xl:pt-[70px]" : "pt-[50px]"
                }`}
              >
                <h3
                  className={`text-[20px] font-semibold leading-[1.2] text-black ${
                    featured
                      ? "lg:text-[24px] xl:text-[26px]"
                      : "lg:text-[16px] xl:text-[18px]"
                  }`}
                >
                  {name}
                </h3>
                <p
                  className={`mt-[16px] text-[16px] leading-[23px] text-[#4D4D4D] ${
                    featured
                      ? "xl:text-[20px] xl:leading-[29px]"
                      : "xl:text-[18px] xl:leading-[25px]"
                  }`}
                >
                  {text}
                </p>
              </div>

              {/* slanted bottom with stars on top of it */}
              <div className="relative -mt-px">
                <svg
                  viewBox="0 0 577 219"
                  aria-hidden="true"
                  className="block h-auto w-full fill-white"
                >
                  <path d="M0 0V22C0 70 30 108 74 119L451 216C460 218 468 219 477 219C533 219 577 175 577 118V0Z" />
                </svg>

                <div
                  className="absolute inset-x-0 top-[20px] flex justify-center gap-[6px]"
                  aria-label="Rated 5 out of 5"
                  role="img"
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar
                      key={star}
                      className="h-[20px] w-[20px] text-[#FFCC00]"
                    />
                  ))}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
