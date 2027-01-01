import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { siteController } from "@/controllers/SiteController";
import { IntroSplash } from "@/views/components/IntroSplash";
import { RouteLoader } from "@/views/components/RouteLoader";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const profile = siteController.getPortfolioViewModel().profile;
const defaultOgImage = "/portofolio/bayora.webp";

export const metadata: Metadata = {
  metadataBase: new URL(profile.baseUrl),
  title: {
    default: `${profile.brandName} | Jasa Pembuatan Website & Portofolio`,
    template: `%s | ${profile.brandName}`,
  },
  description: profile.description,
  keywords: [
    "jasa pembuatan website",
    "jasa web indonesia",
    "pembuatan website next.js",
    "company profile bisnis",
    "landing page umkm",
    "satustudio.id",
  ],
  authors: [{ name: profile.brandName, url: profile.baseUrl }],
  creator: profile.brandName,
  alternates: {
    canonical: profile.baseUrl,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: profile.brandName,
    url: profile.baseUrl,
    title: `${profile.brandName} | Jasa Pembuatan Website & Portofolio`,
    description: profile.description,
    images: [
      {
        url: defaultOgImage,
        width: 1080,
        height: 720,
        alt: `${profile.brandName} - Portofolio Website Bayora`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.brandName} | Jasa Pembuatan Website & Portofolio`,
    description: profile.description,
    images: [defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#3E6256",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakartaSans.variable}>
      <body className="min-h-screen bg-canvas text-body font-sans antialiased">
        <a href="#konten-utama" className="skip-link">
          Lewati ke konten utama
        </a>
        <IntroSplash />
        <RouteLoader />
        {children}
      </body>
    </html>
  );
}
