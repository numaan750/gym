import Image from "next/image";
import Link from "next/link";
import ScrollLink from "@/components/ScrollLink";
import {
  FaApple,
  FaLinkedin,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaHeart,
} from "react-icons/fa";

const footerLinks = [
  { key: "home", targetId: "top" },
  { key: "blog", href: "/blog" },
  { key: "privacy", href: "/privacy-policy" },
  { key: "terms", href: "/terms-and-conditions" },
  { key: "health", href: "/health-disclaimer" },
  { key: "cookies", href: "/cookie-policy" },
  { key: "contact", targetId: "contact" },
];

const socialLinks = [
  { icon: FaLinkedin, href: "#", label: "LinkedIn" },
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaYoutube, href: "#", label: "YouTube" },
];

export default function Footer({ copy, homeHref, appStoreUrl }) {
  return (
    <footer className="relative mt-[120px] w-full bg-[#111111] text-white">
      {/* Download App Card */}
      <div className="mycontainer">
        <div className="relative -mt-[120px] mx-auto flex min-h-[210px] w-full max-w-full flex-col items-center justify-center rounded-[32px] border border-[#FFFFFF33] bg-[#222222] px-5 py-8 text-center sm:px-10">
          <h2 className="text-[25px] font-black uppercase leading-tight sm:text-[32px] lg:text-[34px]">
            {copy.downloadTitle}<span className="text-[#FF6868]">.</span>
          </h2>

          <p className="mt-3 max-w-[550px] text-[14px] leading-[22px] text-white/70 sm:text-[16px] sm:leading-[24px]">
            {copy.downloadDescription}
          </p>

          <Link
            href={appStoreUrl}
            target="_blank"
            aria-label={copy.downloadAria}
            className="relative mt-6 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white/10 px-2.5 py-2.5 text-[11px] font-semibold text-white shadow-lg shadow-black/10 backdrop-blur-xl transition-colors before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:p-px before:content-[''] before:bg-[linear-gradient(to_bottom_right,rgba(255,255,255,0.6),rgba(255,255,255,0.03)_50%,rgba(255,255,255,0.6))] before:[mask-image:linear-gradient(#000,#000),linear-gradient(#000,#000)] before:[mask-clip:content-box,border-box] before:[mask-composite:exclude] hover:bg-white/20 min-[480px]:gap-2 min-[480px]:px-5 min-[480px]:py-3 min-[480px]:text-sm lg:px-6"
          >
            <FaApple aria-hidden="true" className="h-4 w-4 shrink-0" />
            {copy.downloadButton}
          </Link>
        </div>
      </div>

      {/* Footer Content */}
      <div className="mycontainer flex flex-col items-center pb-8 pt-10 sm:pt-12">
        {/* Logo */}
        <ScrollLink         href={homeHref} targetId="top" className="flex flex-col items-center">
          <Image
            src="/LiftPlan-logo.png"
            alt={copy.logoAlt}
            width={60}
            height={60}
            className="h-[60px] w-[60px] rounded-[10px] object-contain"
          />

          <span className="mt-2 text-[24px] font-black text-[#AB0404]">
            LiftPlan
          </span>
        </ScrollLink>

        {/* Navigation Links */}
        <nav className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          {footerLinks.map((link) => (
            link.targetId ? (
              <ScrollLink
                key={link.key}
                href={homeHref}
                targetId={link.targetId}
                className="text-[14px] font-semibold text-white transition-colors hover:text-[#FF6868] sm:text-[18px]"
              >
                {copy.links[link.key]}
              </ScrollLink>
            ) : (
              <Link
                key={link.key}
                href={link.href}
                className="text-[14px] font-semibold text-white transition-colors hover:text-[#FF6868] sm:text-[18px]"
              >
                {copy.links[link.key]}
              </Link>
            )
          ))}
        </nav>

        {/* Copyright */}
        <div className="mt-8 text-center text-[12px] leading-[18px] text-white/70 sm:text-[16px]">
          <p className="flex flex-wrap items-center justify-center gap-1">
            {copy.copyright}
            <FaHeart className="inline-block text-[#AB0404]" />
            {copy.copyrightSuffix}
          </p>

          <p>{copy.rights}</p>
        </div>

        {/* Social Icons
        <div className="mt-6 flex items-center justify-center gap-5">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <Link
              key={label}
              href={href}
              target="_blank"
              aria-label={label}
              className="text-[16px] text-white transition-colors hover:text-[#FF6868]"
            >
              <Icon />
            </Link>
          ))}
        </div> */}
      </div>
    </footer>
  );
}
