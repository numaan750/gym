import Main from "@/components/Main";
import { getAppStoreUrl, getHomeStructuredData } from "@/lib/home-seo";
import { homeTranslations } from "@/lib/home-translations";

export default function HomePageView({ locale }) {
  const copy = homeTranslations[locale];
  const structuredData = getHomeStructuredData(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Main copy={copy} appStoreUrl={getAppStoreUrl(locale)} />
    </>
  );
}
