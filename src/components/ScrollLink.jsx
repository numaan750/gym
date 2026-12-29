"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

const targetStorageKey = "liftplan-scroll-target";

function scrollToTarget(targetId) {
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";

  if (targetId === "top") {
    window.scrollTo({ top: 0, behavior });
    return true;
  }

  const target = document.getElementById(targetId);
  if (!target) return false;

  target.scrollIntoView({ behavior, block: "start" });
  return true;
}

export default function ScrollLink({
  targetId,
  href = "/",
  onClick,
  ...props
}) {
  const router = useRouter();

  const handleClick = (event) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const pathname = window.location.pathname;
    event.preventDefault();
    if (pathname === href && scrollToTarget(targetId)) return;

    if (pathname !== href) {
      sessionStorage.setItem(targetStorageKey, targetId);
      router.push(href, { scroll: false });
    }
  };

  return <Link href={href} onClick={handleClick} {...props} />;
}
