import Link from "next/link";
import ScrollLink from "@/components/ScrollLink";

export const metadata = {
  title: "Health Disclaimer | LiftPlan",
  description:
    "Important health and exercise safety information for users of LiftPlan workout plans, step tracking, BMI, and fitness tools.",
};

const sections = [
  {
    id: "not-medical-advice",
    title: "Not medical advice",
    paragraphs: [
      "LiftPlan provides general educational fitness content and organizational tools. Workout plans, exercise descriptions, BMI results, step counts, distance, calorie estimates, progress information, and other outputs are not medical advice, diagnosis, treatment, rehabilitation, or a substitute for care from a qualified professional.",
      "Do not ignore, delay, or replace professional medical advice because of information shown by LiftPlan. In an emergency, contact local emergency services immediately.",
    ],
  },
  {
    id: "before-you-start",
    title: "Before starting exercise",
    paragraphs: [
      "Exercise carries risks, including soreness, falls, strains, serious injury, and—in rare cases—cardiac events. Consult a physician or another appropriately qualified professional before beginning or changing a program if you are unsure whether exercise is safe for you.",
    ],
    bullets: [
      "Seek professional guidance if you have a heart, breathing, metabolic, neurological, bone, joint, or other medical condition.",
      "Get advice if you are pregnant or postpartum, recovering from surgery or injury, taking medication that may affect exercise, or have been advised to limit activity.",
      "Use extra care if you are new to training, returning after a long break, or planning high-intensity or heavy-resistance exercise.",
      "A personalized plan in the app is based only on the information available to the service and is not an individual medical assessment.",
    ],
  },
  {
    id: "during-exercise",
    title: "Exercise safely",
    bullets: [
      "Choose an appropriate level, warm up, progress gradually, rest when needed, and use correct form.",
      "Inspect equipment and your surroundings. Use a spotter or qualified supervision where an exercise or load requires one.",
      "Stay hydrated and adapt training for heat, cold, altitude, illness, fatigue, pain, and other relevant conditions.",
      "Stop immediately if you experience chest pain, faintness, unusual severe shortness of breath, loss of balance, sudden weakness, or sharp or persistent pain. Seek prompt medical help when appropriate.",
    ],
  },
  {
    id: "estimates",
    title: "Measurements and estimates",
    paragraphs: [
      "Step counts, distance, calories, BMI, and progress figures are estimates. Accuracy can be affected by sensor quality, device placement, permissions, user-entered details, movement patterns, and calculation assumptions. Do not use these figures for medical decisions or as proof of a health condition.",
      "BMI is a broad screening calculation and does not directly measure body fat, fitness, muscle mass, or overall health. A qualified professional can interpret measurements in the context of your individual health.",
    ],
  },
  {
    id: "results",
    title: "No guaranteed results",
    paragraphs: [
      "Fitness results vary based on factors including consistency, technique, nutrition, sleep, stress, health, age, genetics, and training history. LiftPlan does not promise a specific amount of weight loss, muscle gain, strength, endurance, body composition, or improvement within any period.",
      "Images, examples, testimonials, or feature descriptions illustrate possible experiences and should not be interpreted as typical or guaranteed outcomes.",
    ],
  },
  {
    id: "responsibility",
    title: "Your responsibility",
    paragraphs: [
      "You are responsible for deciding whether an exercise, plan, load, schedule, or goal is appropriate for you. You voluntarily assume the ordinary risks associated with physical activity to the extent permitted by law. If instructions appear unclear, unsafe, or inconsistent with professional advice you have received, do not perform the activity.",
      "Parents and guardians are responsible for supervising a minor's use and ensuring that activities are age-appropriate and professionally approved where needed.",
    ],
  },
  {
    id: "updates-contact",
    title: "Updates and questions",
    paragraphs: [
      "We may update this disclaimer to reflect changes to LiftPlan's features or applicable requirements. The latest version and effective date will appear on this page.",
      "For questions about LiftPlan content, use the website contact section or email hello@devsrank.com. For personal health questions, contact a qualified healthcare professional.",
    ],
  },
];

export default function HealthDisclaimerPage() {
  return (
    <main className="min-h-screen pb-12 pt-28 text-white sm:pt-32 lg:pt-36">
      <div className="mycontainer">
        <nav aria-label="Breadcrumb" className="text-sm text-white/60">
          <Link href="/" className="transition-colors hover:text-[#FF6868]">
            Home
          </Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span>Health Disclaimer</span>
        </nav>

        <header className="mt-8">
          <h1 className="text-[34px] font-black leading-tight sm:text-[46px] lg:text-[58px]">
            Health Disclaimer<span className="text-[#AB0404]">.</span>
          </h1>
          <p className="mt-4 text-base leading-7 text-white/70 sm:text-lg">
            Please read this information before following a workout, using a fitness estimate, or making decisions based on LiftPlan content.
          </p>
          <p className="mt-4 text-sm text-white/55">
            Effective date: December 28, 2026
          </p>
        </header>

        <article className="mt-10 space-y-8 sm:space-y-10">
          {sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2 className="text-xl font-bold leading-tight sm:text-2xl">
                {section.title}
              </h2>
              <div className="mt-3 space-y-4 text-[15px] leading-7 text-white/70 sm:text-base">
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul className="list-disc space-y-2 pl-6">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </article>

        <p className="mt-10 text-base leading-7 text-white/70">
          For questions, please{" "}
          <ScrollLink
            targetId="contact"
            className="font-semibold text-[#FF6868] underline"
          >
            contact us
          </ScrollLink>.
        </p>
        <nav aria-label="Other legal documents" className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-white/70">
          <Link href="/privacy-policy" className="transition-colors hover:text-[#FF6868]">
            Privacy Policy
          </Link>
          <Link href="/terms-and-conditions" className="transition-colors hover:text-[#FF6868]">
            Terms & Conditions
          </Link>
          <Link href="/cookie-policy" className="transition-colors hover:text-[#FF6868]">
            Cookie Policy
          </Link>
        </nav>
      </div>
    </main>
  );
}
