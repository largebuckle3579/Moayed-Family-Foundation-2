import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { headers } from "next/headers";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "moayedfamilyfoundation.org";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    metadataBase: new URL(origin),
    title: {
      default: "Moayed Family Foundation",
      template: "%s | Moayed Family Foundation",
    },
    description:
      "Supporting refugee and immigrant families in the San Francisco Bay Area with practical pathways toward stability, independence, and belonging.",
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
      apple: "/apple-touch-icon.png",
    },
    openGraph: {
      type: "website",
      siteName: "Moayed Family Foundation",
      title: "A stronger beginning starts with belonging.",
      description:
        "Practical support for refugee and immigrant families rebuilding their lives in the San Francisco Bay Area.",
      images: [
        {
          url: `${origin}/og.png`,
          width: 1200,
          height: 630,
          alt: "Moayed Family Foundation - a stronger beginning starts with belonging",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "A stronger beginning starts with belonging.",
      description:
        "Practical support for refugee and immigrant families in the San Francisco Bay Area.",
      images: [`${origin}/og.png`],
    },
  };
}

const organizationData = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "Moayed Family Foundation, Inc.",
  description:
    "A nonprofit foundation supporting refugee and immigrant families in the San Francisco Bay Area.",
  email: "infomoayedfamilyfoundation@gmail.com",
  telephone: "+1-408-515-4699",
  areaServed: {
    "@type": "AdministrativeArea",
    name: "San Francisco Bay Area",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={geist.variable}>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }}
        />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
