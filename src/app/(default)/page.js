import HomePageView from "@/components/HomePageView";
import { getHomeMetadata } from "@/lib/home-seo";

export const metadata = getHomeMetadata("us");

export default function HomePage() {
  return <HomePageView locale="us" />;
}
