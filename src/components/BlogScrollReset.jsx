"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function BlogScrollReset() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname.startsWith("/blog")) return;

    let secondFrame;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      });
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      if (secondFrame) cancelAnimationFrame(secondFrame);
    };
  }, [pathname]);

  return null;
}
