import type { Metadata } from "next";

import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
import '@/lib/icons'
config.autoAddCss = false

import { Geist, Geist_Mono } from "next/font/google";
import { MotionConfig } from "motion/react";
import { ThemeProvider } from "next-themes";
import Script from "next/script";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import PortfolioLoader from "@/components/PortfolioLoader";
import { DesignProvider } from "@/components/DesignProvider";
import {
  SITE_OWNER,
  SITE_TITLE,
  SITE_DESCRIPTION,
  SITE_URL,
  SITE_NAME,
  OG_IMAGE,
  GA_ID,
  GITHUB_URL,
  LINKEDIN_URL,
} from "@/lib/constants";
import "./globals.css";
import "./portfolio-performance.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_OWNER} | ${SITE_TITLE}`,
    template: `%s | ${SITE_OWNER}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    SITE_OWNER,
    SITE_TITLE,
    "AI Development",
    "Web Developer",
    "React",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: SITE_OWNER, url: SITE_URL }],
  creator: SITE_OWNER,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: `${SITE_OWNER} | ${SITE_TITLE}`,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${SITE_OWNER} — ${SITE_TITLE} Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_OWNER} | ${SITE_TITLE}`,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  icons: {
    icon: "/logo-icon.svg",
    shortcut: "/logo-icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      data-design="liquid-glass"
      suppressHydrationWarning
    >
      <head>
        <script
          id="design-initializer"
          dangerouslySetInnerHTML={{
            __html: `(function () {
  var root = document.documentElement;
  var path = window.location.pathname;
  var search = new URLSearchParams(window.location.search);
  var urlDesign = search.get("design");
  var gameRoute = path === "/games" || path.indexOf("/games/") === 0;
  var design = "liquid-glass";

  if (gameRoute) {
    design = "classic";
  } else if (urlDesign === "classic" || urlDesign === "liquid-glass") {
    design = urlDesign;
  } else {
    var storedDesign = null;
    try {
      storedDesign = window.localStorage.getItem("design-preference");
    } catch (_) {}

    if (storedDesign === "classic" || storedDesign === "liquid-glass") {
      design = storedDesign;
    }
  }

  root.setAttribute("data-design", design);
})();`,
          }}
        />
        <script
          id="portfolio-loader-initializer"
          dangerouslySetInnerHTML={{
            __html: `(function () {
  var path = window.location.pathname;
  var isPortfolioHome = path === "/" || path === "/index.html";
  if (!isPortfolioHome) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  document.documentElement.setAttribute("data-portfolio-loader", "show");
  document.documentElement.setAttribute(
    "data-portfolio-loader-started-at",
    String(window.performance.now()),
  );
})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: SITE_OWNER,
              url: SITE_URL,
              image: `${SITE_URL}${OG_IMAGE}`,
              jobTitle: SITE_TITLE,
              description: SITE_DESCRIPTION,
              sameAs: [LINKEDIN_URL, GITHUB_URL],
            }),
          }}
        />

        <link rel="stylesheet" type='text/css' href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css" />
      </head>
      <body>
        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}');
            `,
          }}
        />

        {/* Font Awesome - Configure to prevent hydration mismatch */}
        {/* <Script
          id="font-awesome-config"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.FontAwesomeConfig = { autoReplaceSvg: false };
            `,
          }}
        /> */}
        {/* <Script
          src="https://kit.fontawesome.com/71cdb6ba78.js"
          crossOrigin="anonymous"
          strategy="beforeInteractive"
        /> */}
        {/* <Script
          id="font-awesome-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              if (window.FontAwesome) {
                window.FontAwesome.config.autoReplaceSvg = 'nest';
                window.FontAwesome.dom.i2svg();
              }
            `,
          }}
        /> */}
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <DesignProvider>
            <MotionConfig reducedMotion="user">
              <Suspense fallback={null}>
                <AnalyticsTracker />
              </Suspense>
              <Navbar />
              {children}
              <Footer />
              <PortfolioLoader />
            </MotionConfig>
          </DesignProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
