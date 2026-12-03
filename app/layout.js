import "./globals.css";
import Script from "next/script";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { websiteSchema, organizationSchema } from "@/lib/seo";

export const metadata = {
  metadataBase: new URL("https://www.promptforums.org"),
  title: {
    default: "PromptForums — L'annuaire des meilleurs sites et prompts IA",
    template: "%s | PromptForums",
  },
  description:
    "Découvrez, comparez et notez les meilleurs sites, outils et prompts d'intelligence artificielle. Annuaire francophone avec listings premium, prompts communautaires et bons plans IA.",
  keywords: [
    "prompts IA",
    "annuaire IA",
    "ChatGPT",
    "Midjourney",
    "prompt engineering",
    "outils intelligence artificielle",
  ],
  openGraph: {
    title: "PromptForums — L'annuaire des meilleurs sites et prompts IA",
    description:
      "Découvrez, comparez et notez les meilleurs sites, outils et prompts d'intelligence artificielle.",
    url: "https://www.promptforums.org",
    siteName: "PromptForums",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PromptForums — L'annuaire des meilleurs sites et prompts IA",
    description:
      "Découvrez, comparez et notez les meilleurs sites, outils et prompts d'intelligence artificielle.",
  },
  verification: {
    google: "pvZWEpf7e0OU7ON6iM6l2rzdx0T7pd7_mBsLzewXIZ8",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5VFX93P7"
        />
        <Script
          id="google-tag-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());`,
          }}
        />
        <JsonLd data={websiteSchema()} />
        <JsonLd data={organizationSchema()} />
      </head>
      <body>
        <Providers>
          <Header />
          <main className="mx-auto min-h-[70vh] max-w-7xl px-6 py-10">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
