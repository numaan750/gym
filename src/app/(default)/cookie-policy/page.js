import Link from "next/link";
import ScrollLink from "@/components/ScrollLink";

export const metadata = {
  title: "Cookie Policy | LiftPlan",
  description:
    "Understand how the LiftPlan website may use cookies, local storage, and similar technologies and how you can control them.",
};

const sections = [
  {
    id: "about-technologies",
    title: "About cookies and similar technologies",
    paragraphs: [
      "Cookies are small text files that a website can place on your browser. Similar technologies include local storage, session storage, pixels, and software development kits. They can remember settings, support security, help features work, or provide information about performance.",
      "This policy explains how these technologies may be used on the LiftPlan website. The LiftPlan mobile app may use device storage or platform technologies rather than browser cookies; those practices are covered by our Privacy Policy.",
    ],
  },
  {
    id: "current-use",
    title: "How this website currently uses them",
    paragraphs: [
      "The current LiftPlan website does not intentionally set advertising cookies or use cookies to build advertising profiles. Core pages can be viewed without creating an account. The contact form uses a short-lived, signed CAPTCHA challenge sent with your submission to prevent automated abuse; it is not used for advertising or cross-site tracking.",
      "Hosting, security, or content-delivery providers may process limited request information or use strictly necessary technologies to deliver and protect the site. If optional analytics, preference, or advertising technologies are introduced, this policy and any required consent controls will be updated before they are used where law requires consent.",
    ],
  },
  {
    id: "categories",
    title: "Technology categories",
    bullets: [
      "Strictly necessary: enables security, traffic management, fraud prevention, network delivery, and features you request. The site may not function properly without these technologies.",
      "Preferences: remembers choices such as display or language settings. LiftPlan will use these only when the relevant preference feature is available.",
      "Analytics and performance: helps understand visits, errors, and performance in aggregated form. We will request consent where applicable before using non-essential analytics.",
      "Advertising: supports personalized advertising or cross-site measurement. The current website does not intentionally use this category.",
    ],
  },
  {
    id: "third-parties",
    title: "Third-party links and services",
    paragraphs: [
      "Links to external services, such as the Apple App Store, take you to platforms controlled by third parties. Those services may set their own cookies or use similar technologies under their own policies. LiftPlan does not control cookies placed after you leave our website.",
      "Review the privacy and cookie information offered by each third party before providing information or changing settings on its platform.",
    ],
  },
  {
    id: "controls",
    title: "Your controls",
    paragraphs: [
      "Most browsers allow you to view, block, or delete cookies and clear site storage. You can usually find these options under privacy or site settings. Blocking strictly necessary technologies may cause security checks, forms, or other features to stop working correctly.",
      "Browser controls vary by provider and device. You may also be able to limit tracking through operating-system privacy settings. Because the current website does not intentionally use advertising cookies, it does not currently offer an advertising-cookie opt-out panel.",
    ],
  },
  {
    id: "changes-contact",
    title: "Changes and contact",
    paragraphs: [
      "We may update this Cookie Policy when technologies or legal requirements change. The revised policy will be posted here with an updated effective date, and consent choices will be presented where required.",
      "Questions about website technologies can be sent through the LiftPlan contact section or to hello@devsrank.com.",
    ],
  },
];

export default function CookiePolicyPage() {
  return (
    <main className="min-h-screen pb-12 pt-28 text-white sm:pt-32 lg:pt-36">
      <div className="mycontainer">
        <nav aria-label="Breadcrumb" className="text-sm text-white/60">
          <Link href="/" className="transition-colors hover:text-[#FF6868]">
            Home
          </Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span>Cookie Policy</span>
        </nav>

        <header className="mt-8">
          <h1 className="text-[34px] font-black leading-tight sm:text-[46px] lg:text-[58px]">
            Cookie Policy<span className="text-[#AB0404]">.</span>
          </h1>
          <p className="mt-4 text-base leading-7 text-white/70 sm:text-lg">
            This policy explains the browser technologies the LiftPlan website uses or may use and the controls available to you.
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
          <Link href="/health-disclaimer" className="transition-colors hover:text-[#FF6868]">
            Health Disclaimer
          </Link>
        </nav>
      </div>
    </main>
  );
}
