import { Suspense } from "react";
import { getAppStoreUrl } from "@/lib/home-seo";
import Navbar from "@/mutual-componenst/Navbar";
import Footer from "@/mutual-componenst/Footer";
import HomeScrollManager from "@/components/HomeScrollManager";
import BlogScrollReset from "@/components/BlogScrollReset";
import { homeTranslations } from "@/lib/home-translations";

export default function SiteShell({ children, locale, homeHref }) {
  const copy = homeTranslations[locale];
  const appStoreUrl = getAppStoreUrl(locale);

  return (
    <>
      <Suspense fallback={null}>
        <HomeScrollManager />
      </Suspense>
      <Suspense fallback={null}>
        <BlogScrollReset />
      </Suspense>
      <Navbar appStoreUrl={appStoreUrl} copy={copy.navigation} homeHref={homeHref} />
      {children}
      <Footer appStoreUrl={appStoreUrl} copy={copy.footer} homeHref={homeHref} />
    </>
  );
}
