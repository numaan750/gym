"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const targetStorageKey = "liftplan-scroll-target";
const localizedHomePaths = [
  "/us",
  "/uk",
  "/de",
  "/fr",
  "/ru",
  "/cn",
  "/br",
  "/jp",
  "/mx",
  "/vn",
  "/it",
  "/sa",
];

function scrollToTarget(targetId) {
  if (targetId === "top") {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
    return true;
  }

  const target = document.getElementById(targetId);
  if (!target) return false;

  const top =
    target.getBoundingClientRect().top +
    window.scrollY -
    (targetId === "contact" ? 96 : 112);

  window.scrollTo({
    top: Math.max(0, top),
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
  return true;
}

export default function HomeScrollManager() {
  const pathname = usePathname();

  useEffect(() => {
    if (
      (pathname !== "/" && !localizedHomePaths.includes(pathname)) ||
      window.location.hash
    ) {
      return;
    }

    const targetId = sessionStorage.getItem(targetStorageKey);
    if (!targetId) return;

    let attempts = 0;
    let frame;

    const tryScroll = () => {
      if (scrollToTarget(targetId)) {
        sessionStorage.removeItem(targetStorageKey);
        return;
      }

      attempts += 1;
      if (attempts < 60) frame = requestAnimationFrame(tryScroll);
      else sessionStorage.removeItem(targetStorageKey);
    };

    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(tryScroll);
    });

    return () => {
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
