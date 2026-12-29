import { homeTranslations, localeCodes, localeSettings } from "@/lib/home-translations";

export const siteUrl = new URL(process.env.SITE_URL || "http://localhost:3000");

export function getHomePath(locale) {
  // The root and /us render the same US homepage.
  return locale === "us" ? "/" : `/${locale}`;
}

function getLanguageAlternates() {
  return Object.fromEntries([
    ...localeCodes.map((code) => [localeSettings[code].htmlLang, getHomePath(code)]),
    ["x-default", "/"],
  ]);
}

function getRegion(locale) {
  // The /uk route uses en-GB, so its ISO country and Apple storefront are GB.
  return new Intl.Locale(localeSettings[locale].htmlLang).region;
}

export function getAppStoreUrl(locale) {
  return `https://apps.apple.com/${getRegion(locale).toLowerCase()}/app/id6783656833`;
}

export function getHomeMetadata(locale) {
  const copy = homeTranslations[locale];
  const settings = localeSettings[locale];
  const url = getHomePath(locale);
  const images = [
    {
      url: "/home-images/About-liftplan.png",
      width: 2620,
      height: 1499,
      alt: copy.metadata.imageAlt,
    },
  ];

  return {
    metadataBase: siteUrl,
    title: copy.metadata.title,
    description: copy.metadata.description,
    alternates: {
      canonical: url,
      languages: getLanguageAlternates(),
    },
    openGraph: {
      type: "website",
      siteName: "LiftPlan",
      url,
      locale: settings.openGraphLocale,
      alternateLocale: localeCodes
        .filter((code) => code !== locale)
        .map((code) => localeSettings[code].openGraphLocale),
      title: copy.metadata.title,
      description: copy.metadata.description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: copy.metadata.title,
      description: copy.metadata.description,
      images,
    },
  };
}

export function getHomeStructuredData(locale) {
  const copy = homeTranslations[locale];
  const { htmlLang: inLanguage, currency, countryName } =
    localeSettings[locale];
  const url = new URL(getHomePath(locale), siteUrl).href;
  const appStoreUrl = getAppStoreUrl(locale);
  const appId = `${url}#download`;
  const countryId = `${url}#country`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Country",
        "@id": countryId,
        name: countryName,
        identifier: getRegion(locale),
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: copy.metadata.title,
        description: copy.metadata.description,
        inLanguage,
        contentLocation: { "@id": countryId },
        mainEntity: { "@id": appId },
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        url,
        name: "LiftPlan",
        description: copy.hero.description,
        inLanguage,
        applicationCategory: "HealthApplication",
        operatingSystem: "iOS",
        downloadUrl: appStoreUrl,
        offers: {
          "@type": "Offer",
          price: 0,
          priceCurrency: currency,
          eligibleRegion: { "@id": countryId },
          url: appStoreUrl,
        },
        review: copy.reviews.items.map(({ name, text, rating }) => ({
          "@type": "Review",
          inLanguage,
          author: { "@type": "Person", name },
          reviewBody: text,
          reviewRating: { "@type": "Rating", ratingValue: rating, bestRating: 5 },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        url: `${url}#faq`,
        about: { "@id": appId },
        inLanguage,
        mainEntity: copy.faq.items.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
      {
        "@type": "HowTo",
        "@id": `${url}#how-it-works`,
        url: `${url}#how-it-works`,
        about: { "@id": appId },
        name: copy.planner.schemaName,
        inLanguage,
        step: copy.planner.steps.map(({ title, text }, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: title,
          text,
        })),
      },
    ],
  };
}
