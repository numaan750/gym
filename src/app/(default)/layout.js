import "../globals.css";
import { inter } from "@/lib/fonts";
import SiteShell from "@/components/SiteShell";

export default function RootLayout({ children }) {
  return (
    <html lang="en-US" className="h-full antialiased">
      <body className={`${inter.className} min-h-full flex flex-col`}>
        <SiteShell locale="us" homeHref="/">
          {children}
        </SiteShell>
      </body>
    </html>
  );
}
