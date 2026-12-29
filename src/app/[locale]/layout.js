import { notFound } from "next/navigation";
import "../globals.css";
import SiteShell from "@/components/SiteShell";
import { inter } from "@/lib/fonts";
import { localeCodes, localeSettings } from "@/lib/home-translations";

export function generateStaticParams() {
  return localeCodes.map((locale) => ({ locale }));
}

export default async function LocaleRootLayout({ children, params }) {
  const { locale } = await params;
  const settings = localeSettings[locale];

  if (!settings) notFound();

  return (
    <html
      lang={settings.htmlLang}
      dir={settings.direction ?? "ltr"}
      className="h-full antialiased"
    >
      <body className={`${inter.className} min-h-full flex flex-col`}>
        <SiteShell locale={locale} homeHref={`/${locale}`}>
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
