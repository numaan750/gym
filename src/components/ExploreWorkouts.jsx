import Image from "next/image";
import Link from "next/link";

const appStoreUrl =
  "https://apps.apple.com/pk/app/gym-tracker-liftplan/id6783656833";

const categories = [
  {
    label: "No Equipment",
    title: "Bodyweight training",
    text: "Train anywhere with moves that use your own body weight to build strength and control.",
    image: "/home-images/Bodyweight-training.png",
  },
  {
    label: "Gym Equipment",
    title: "Gym strength",
    text: "Build a routine around dumbbells, barbells, or machines and work toward lifting more over time.",
    image: "/home-images/Gym-strength.png",
  },
  {
    label: "Cardio & Circuits",
    title: "Conditioning",
    text: "Mix short bursts of effort with recovery to build stamina for longer sessions.",
    image: "/home-images/Conditioning.png",
  },
];

export default function ExploreWorkouts() {
  return (
    <section id="explore" className="w-full bg-[#111111] py-[50px] text-white">
      <div className="mycontainer text-center">
        <h2 className="text-[28px] font-black uppercase leading-[1.15] tracking-[-0.02em] sm:text-[34px] lg:text-[48px]">
          Explore Workouts<span className="text-[#FF6B6B]">.</span>
        </h2>
        <p className="mx-auto mt-[14px] max-w-[790px] text-[16px] leading-[23px] text-white/80 sm:text-[18px] sm:leading-[27px] lg:mt-[16px] lg:text-[22px] lg:leading-[29px]">
          Find a way to train that fits your space, equipment, and goals.
        </p>
      </div>

      <ul className="mycontainer flex flex-wrap justify-center gap-[24px] pt-[28px] lg:pt-[48px]">
        {categories.map(({ label, title, text, image }) => (
          <li
            key={title}
            className="w-full overflow-hidden rounded-[20px] border border-[#3B3536] bg-[#1D1B1B] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
          >
            <Link
              href={appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open LiftPlan App Store listing for ${title}`}
              className="block h-full transition-colors duration-300 hover:bg-[#222222] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF6868]"
            >
              <Image
                src={image}
                alt={title}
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
