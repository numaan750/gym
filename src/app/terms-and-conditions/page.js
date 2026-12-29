import Link from "next/link";
import ScrollLink from "@/components/ScrollLink";

export const metadata = {
  title: "Terms & Conditions | LiftPlan",
  description:
    "Read the terms governing access to the LiftPlan website, workout-planning tools, activity features, and related services.",
};

const sections = [
  {
    id: "acceptance",
    title: "Acceptance and eligibility",
    paragraphs: [
      "These Terms & Conditions form an agreement between you and LiftPlan and govern your access to this website, the LiftPlan app, workout plans, calculators, activity features, content, and related services. By using a service, you confirm that you have read and agree to these terms and our Privacy Policy.",
      "You must be legally capable of entering this agreement. If you are a minor where you live, a parent or legal guardian must review and approve your use. If you use LiftPlan for an organization, you confirm that you have authority to bind it.",
    ],
  },
  {
    id: "service-purpose",
    title: "Service purpose",
    paragraphs: [
      "LiftPlan provides general fitness information and tools that may help users organize workouts, explore training splits, record progress, count steps, estimate distance or calories, and calculate BMI. Features and availability may vary by device, region, version, permissions, and subscription status.",
      "LiftPlan is not a medical provider, personal trainer, dietitian, emergency service, or substitute for professional care. Estimates and suggested plans are informational and may be incomplete or unsuitable for an individual. The Health Disclaimer is part of these terms.",
    ],
  },
  {
    id: "safe-use",
    title: "Safe and responsible use",
    bullets: [
      "Consult an appropriately qualified professional before beginning or changing an exercise program, especially if you have an injury, medical condition, are pregnant, take medication, or have been inactive.",
      "Stop exercising and seek appropriate help if you feel pain, faintness, chest discomfort, severe shortness of breath, or another concerning symptom.",
      "Use proper technique, safe equipment, suitable surroundings, and reasonable progression. You remain responsible for deciding whether an activity is safe for you.",
      "Do not rely on LiftPlan for diagnosis, treatment, emergencies, or precise medical or calorie measurements.",
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    paragraphs: [
      "You may use LiftPlan only for lawful, personal purposes unless we agree otherwise in writing. You are responsible for information submitted through your device or account.",
    ],
    bullets: [
      "Do not interfere with the services, bypass security, probe systems, introduce malicious code, overload infrastructure, or automate access without permission.",
      "Do not misuse the contact form, submit unlawful or harmful material, impersonate another person, or violate another party's privacy or intellectual-property rights.",
      "Do not copy, scrape, sell, sublicense, reverse engineer, or commercially exploit the services or their content except where applicable law expressly allows it.",
      "Do not use workout content in a way that creates a misleading claim of medical approval, guaranteed results, or affiliation with LiftPlan.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Content and intellectual property",
    paragraphs: [
      "The LiftPlan name, logo, visual design, software, text, graphics, workout content, and other materials are owned by LiftPlan or its licensors and are protected by applicable laws. Subject to these terms, you receive a limited, revocable, non-exclusive, non-transferable license to use the services for personal purposes.",
      "You retain ownership of content you submit. You grant LiftPlan a limited license to host, process, transmit, and use that content only as needed to provide, secure, support, and improve the services or comply with law. Feedback may be used without restriction or compensation, provided it does not identify you publicly without permission.",
    ],
  },
  {
    id: "third-parties",
    title: "Third-party services",
    paragraphs: [
      "The website may link to the Apple App Store and other third-party services. Their terms, privacy practices, availability, charges, and decisions are controlled by those third parties. A link does not mean LiftPlan endorses every item or statement on an external service.",
      "Mobile platform providers may impose additional terms. If those terms conflict with these terms regarding the platform's own services, the platform terms control only for that part of your use.",
    ],
  },
  {
    id: "availability",
    title: "Availability, changes, and termination",
    paragraphs: [
      "We may add, modify, suspend, or discontinue features to improve the service, address security or legal needs, or respond to operational constraints. We do not promise that every feature will always be available, error-free, or compatible with every device.",
      "You may stop using LiftPlan at any time. We may restrict or terminate access if you materially violate these terms, create risk or harm, or if required by law. Provisions that should logically survive termination—including ownership, disclaimers, liability limits, and dispute terms—will survive.",
    ],
  },
  {
    id: "disclaimers-liability",
    title: "Disclaimers and limits of liability",
    paragraphs: [
      "To the maximum extent permitted by law, the services are provided on an “as is” and “as available” basis without warranties of merchantability, fitness for a particular purpose, non-infringement, accuracy, uninterrupted operation, or guaranteed fitness results.",
      "To the maximum extent permitted by law, LiftPlan and its providers will not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages, loss of data, loss of opportunity, or injuries arising from unsafe exercise decisions. Nothing in these terms excludes a warranty or liability that cannot legally be excluded.",
    ],
  },
  {
    id: "law-changes-contact",
    title: "Governing law, changes, and contact",
    paragraphs: [
      "These terms are governed by the laws of Pakistan, without regard to conflict-of-law principles, unless mandatory consumer law in your location requires otherwise. Before starting formal proceedings, both sides should try in good faith to resolve a dispute through written contact.",
      "We may revise these terms when services or laws change. The updated version will be posted here with a new effective date. Continued use after an update means you accept the revised terms to the extent permitted by law.",
      "Questions about these terms can be sent through the website contact section or to hello@devsrank.com. Our listed location is Faisalabad, Pakistan.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen pb-12 pt-28 text-white sm:pt-32 lg:pt-36">
      <div className="mycontainer">
        <nav aria-label="Breadcrumb" className="text-sm text-white/60">
          <Link href="/" className="transition-colors hover:text-[#FF6868]">
            Home
          </Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span>Terms & Conditions</span>
        </nav>

        <header className="mt-8">
          <h1 className="text-[34px] font-black leading-tight sm:text-[46px] lg:text-[58px]">
            Terms & Conditions<span className="text-[#AB0404]">.</span>
          </h1>
          <p className="mt-4 text-base leading-7 text-white/70 sm:text-lg">
            These terms set out your rights and responsibilities when using LiftPlan&apos;s website, fitness content, planning tools, and related services.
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
          <Link href="/health-disclaimer" className="transition-colors hover:text-[#FF6868]">
            Health Disclaimer
          </Link>
          <Link href="/cookie-policy" className="transition-colors hover:text-[#FF6868]">
            Cookie Policy
          </Link>
        </nav>
      </div>
    </main>
  );
}
