import Link from "next/link";
import ScrollLink from "@/components/ScrollLink";

export const metadata = {
  title: "Privacy Policy | LiftPlan",
  description:
    "Learn how LiftPlan collects, uses, protects, and shares information when you use our website, contact form, and fitness services.",
};

const sections = [
  {
    id: "scope",
    title: "Scope of this policy",
    paragraphs: [
      "This Privacy Policy explains how LiftPlan handles information when you visit this website, contact us, download the LiftPlan app, or use related workout-planning and activity-tracking services. It applies only to services controlled by LiftPlan and not to third-party websites or platforms that have their own privacy practices.",
      "By using the services, you acknowledge the practices described here. If you do not agree, please stop using the relevant service and contact us if you want to exercise a privacy right.",
    ],
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    paragraphs: [
      "The information we receive depends on how you interact with LiftPlan. We collect information you provide, limited technical information needed to operate the website, and fitness information you choose to enter into app features.",
    ],
    bullets: [
      "Contact details and messages: first and last name, email address, phone number, subject, and message submitted through the website contact form.",
      "Fitness and profile details you choose to provide: goals, experience level, workout preferences, plan selections, progress entries, body measurements, BMI inputs, and similar information used to personalize features.",
      "Activity information: completed workouts, exercise history, steps, walking distance, and estimated calories when you enable or use those features.",
      "Technical and security data: device or browser type, approximate network information, request timestamps, error records, and anti-abuse information reasonably required to keep the services secure and working.",
      "Communications and support records, including feedback, partnership inquiries, and steps taken to resolve a request.",
    ],
  },
  {
    id: "how-we-use-information",
    title: "How we use information",
    bullets: [
      "Provide workout plans, fitness tools, progress features, step tracking, BMI calculations, and other functions you request.",
      "Personalize the experience based on goals, level, preferences, and activity you choose to record.",
      "Deliver, secure, maintain, troubleshoot, and improve the website and app.",
      "Reply to support requests, feedback, and partnership inquiries submitted through the contact form.",
      "Detect spam, fraud, abuse, security incidents, and violations of our Terms & Conditions.",
      "Meet legal obligations, enforce our agreements, and protect users, LiftPlan, and the public where permitted by law.",
    ],
  },
  {
    id: "legal-bases",
    title: "Legal bases and your choices",
    paragraphs: [
      "Where applicable law requires a legal basis, we process information to perform a contract with you, pursue legitimate interests such as service security and improvement, comply with law, or act with your consent. You may withdraw consent at any time, but this does not affect processing already completed.",
      "You can choose not to provide optional information or disable device permissions. Some features may then be unavailable or less personalized. Device-level permissions, such as access used for step or activity features, can be changed in your operating system settings.",
    ],
  },
  {
    id: "sharing",
    title: "When information may be shared",
    paragraphs: [
      "We do not sell personal information. We may share only what is reasonably necessary with service providers that support hosting, email delivery, security, analytics, customer support, or app distribution; with professional advisers; or with authorities when legally required.",
      "Information may also be transferred as part of a merger, financing, reorganization, sale of assets, or similar business transaction, subject to appropriate confidentiality and legal safeguards. We may share aggregated or de-identified information that does not reasonably identify you.",
    ],
  },
  {
    id: "retention-security",
    title: "Retention and security",
    paragraphs: [
      "We retain information only as long as reasonably needed for the purposes described in this policy, including providing services, maintaining records, resolving disputes, enforcing agreements, and meeting legal requirements. Retention periods vary by the type of information and the reason it was collected.",
      "We use reasonable administrative, technical, and organizational safeguards. However, no internet transmission or storage system is completely secure, so we cannot guarantee absolute security. Please use a secure device and avoid sending sensitive medical information through the general contact form.",
    ],
  },
  {
    id: "rights",
    title: "Your privacy rights",
    paragraphs: [
      "Depending on where you live, you may have rights to request access, correction, deletion, restriction, objection, portability, or withdrawal of consent. You may also have the right to complain to a local data-protection authority.",
      "To submit a request, use the website contact section and identify the account or information involved. We may ask for reasonable verification before acting, and we may retain information where law permits or requires it. Authorized agents should provide proof of authority.",
    ],
  },
  {
    id: "children-international",
    title: "Children and international processing",
    paragraphs: [
      "LiftPlan is not directed to children under 13, and we do not knowingly collect their personal information. A minor should use the services only with permission and supervision from a parent or legal guardian. If you believe a child provided information improperly, contact us so we can review and remove it where appropriate.",
      "Our providers may process information in countries other than your own. Where required, we use appropriate safeguards for international transfers, but privacy laws may differ between jurisdictions.",
    ],
  },
  {
    id: "changes-contact",
    title: "Changes and contact",
    paragraphs: [
      "We may update this policy when our services, practices, or legal obligations change. We will post the revised version here and update its effective date. Material changes may also be highlighted through the website or app where appropriate.",
      "For privacy questions or requests, contact LiftPlan through the website contact section or email hello@devsrank.com. Our listed location is Faisalabad, Pakistan.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen pb-12 pt-28 text-white sm:pt-32 lg:pt-36">
      <div className="mycontainer">
        <nav aria-label="Breadcrumb" className="text-sm text-white/60">
          <Link href="/" className="transition-colors hover:text-[#FF6868]">
            Home
          </Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span>Privacy Policy</span>
        </nav>

        <header className="mt-8">
          <h1 className="text-[34px] font-black leading-tight sm:text-[46px] lg:text-[58px]">
            Privacy Policy<span className="text-[#AB0404]">.</span>
          </h1>
          <p className="mt-4 text-base leading-7 text-white/70 sm:text-lg">
            This policy describes what information LiftPlan receives, why we use it, when it may be shared, and the choices available to you.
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
          <Link href="/terms-and-conditions" className="transition-colors hover:text-[#FF6868]">
            Terms & Conditions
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
