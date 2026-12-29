"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaApple } from "react-icons/fa";
import { HiChevronRight, HiMenu, HiX } from "react-icons/hi";
import ScrollLink from "@/components/ScrollLink";

const navLinks = [
  { key: "home", targetId: "top" },
  { key: "about", targetId: "about" },
  { key: "workouts", targetId: "workouts" },
  { key: "progress", targetId: "progress" },
  { key: "features", targetId: "features" },
  { key: "blog", href: "/blog" },
  { key: "contact", targetId: "contact" },
];

export default function Navbar({ copy, homeHref, appStoreUrl }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    let previousScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const distance = currentScrollY - previousScrollY;

      if (isOpen) {
        setIsOpen(false);
      }

      if (currentScrollY < 32) {
        setIsVisible(true);
        setIsScrolled(false);
      } else if (distance > 8) {
        setIsVisible(false);
        setIsScrolled(true);
      } else if (distance < -8) {
        setIsVisible(true);
        setIsScrolled(true);
      }

      previousScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full text-white transition-[transform,opacity,background-color,backdrop-filter,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
      } ${
        isScrolled
          ? "border-b border-white/10 bg-black/55 shadow-[0_10px_30px_rgba(0,0,0,0.18)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mycontainer flex items-center gap-2 py-3.5 min-[480px]:grid min-[480px]:grid-cols-[1fr_auto_1fr] lg:py-5">
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? copy.closeMenu : copy.openMenu}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="flex items-center justify-self-start rounded-lg p-1 text-white transition-colors hover:bg-white/10 lg:hidden"
        >
          {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
        </button>

        <ScrollLink
          href={homeHref}
          targetId="top"
          onClick={closeMenu}
          className="flex items-center gap-2 text-white min-[480px]:justify-self-center min-[480px]:gap-2.5 lg:justify-self-start"
        >
          <Image
            src="/LiftPlan-logo.png"
            alt={copy.logoAlt}
            width={48}
            height={48}
            loading="eager"
            className="h-12 w-12 rounded-[10px] border border-[#AB0404] object-contain min-[480px]:h-12 min-[480px]:w-12"
          />
          <span className="hidden whitespace-nowrap text-[16px] font-bold min-[375px]:inline min-[480px]:text-lg lg:text-[18px]">
            LiftPlan
          </span>
        </ScrollLink>

        <nav className="hidden items-center justify-center gap-4 whitespace-nowrap md:gap-7 lg:flex xl:gap-7 2xl:gap-10">
          {navLinks.map((link) =>
            link.href ? (
              <Link
                key={link.key}
                href={link.href}
                className="text-sm font-medium text-white transition-colors hover:text-red-500 xl:text-base"
              >
                {copy[link.key]}
              </Link>
            ) : (
              <ScrollLink
                key={link.key}
                href={homeHref}
                targetId={link.targetId}
                className="text-sm font-medium text-white transition-colors hover:text-red-500 xl:text-base"
              >
                {copy[link.key]}
              </ScrollLink>
            ),
          )}
        </nav>

        <Link
          href={appStoreUrl}
          target="_blank"
          aria-label={copy.downloadAria}
          className="relative ml-auto flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white/10 px-2.5 py-2.5 text-[11px] font-semibold text-white shadow-lg shadow-black/10 backdrop-blur-xl transition-colors before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:p-px before:content-[''] before:bg-[linear-gradient(to_bottom_right,rgba(255,255,255,0.6),rgba(255,255,255,0.03)_50%,rgba(255,255,255,0.6))] before:[mask-image:linear-gradient(#000,#000),linear-gradient(#000,#000)] before:[mask-clip:content-box,border-box] before:[mask-composite:exclude] hover:bg-white/20 min-[480px]:gap-2 min-[480px]:px-5 min-[480px]:py-3 min-[480px]:text-sm lg:px-6"
        >
          <FaApple aria-hidden="true" className="h-4 w-4 shrink-0" />
          {copy.download}
        </Link>
      </div>

      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label={copy.mobileMenu}
          className="absolute left-[5%] top-full z-50 w-[90%] max-w-[420px] max-h-[calc(100dvh-88px)] overflow-y-auto rounded-2xl border border-[#333333] border-t-2 border-t-[#AB0404] bg-[#111111] p-2 shadow-[0_18px_48px_rgba(0,0,0,0.65)] lg:hidden"
        >
          {navLinks.map((link) => (
            link.href ? (
              <Link
                key={link.key}
                href={link.href}
                onClick={closeMenu}
                className="group flex min-h-14 items-center justify-between gap-4 rounded-[10px] border-b border-white/10 px-4 py-3 text-base font-semibold text-white transition-colors last:border-b-0 hover:bg-[#222222] hover:text-[#FF6868] focus-visible:bg-[#222222] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#FF6868]"
              >
                <span>{copy[link.key]}</span>
                <HiChevronRight aria-hidden="true" className="h-5 w-5 shrink-0 text-white/40 transition-colors group-hover:text-[#FF6868]" />
              </Link>
            ) : (
              <ScrollLink
                key={link.key}
                href={homeHref}
                targetId={link.targetId}
                onClick={closeMenu}
                className="group flex min-h-14 items-center justify-between gap-4 rounded-[10px] border-b border-white/10 px-4 py-3 text-base font-semibold text-white transition-colors last:border-b-0 hover:bg-[#222222] hover:text-[#FF6868] focus-visible:bg-[#222222] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#FF6868]"
              >
                <span>{copy[link.key]}</span>
                <HiChevronRight aria-hidden="true" className="h-5 w-5 shrink-0 text-white/40 transition-colors group-hover:text-[#FF6868]" />
              </ScrollLink>
            )
          ))}
        </nav>
      )}
    </header>
  );
}
