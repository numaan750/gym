import { notFound } from "next/navigation";
import HomePageView from "@/components/HomePageView";
import { getHomeMetadata } from "@/lib/home-seo";
import { localeCodes } from "@/lib/home-translations";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (!localeCodes.includes(locale)) notFound();
  return getHomeMetadata(locale);
}

export default async function LocalizedHomePage({ params }) {
  const { locale } = await params;
  if (!localeCodes.includes(locale)) notFound();

  return <HomePageView locale={locale} />;
}
