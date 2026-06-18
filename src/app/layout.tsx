import "@/styles/global.css";
import { clsx } from "clsx";
import type { Metadata } from "next";
import { Inter, Martian_Mono } from "next/font/google";
import type { FC, ReactNode } from "react";

const sansFont = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const monoFont = Martian_Mono({
  variable: "--font-martian-mono",
  subsets: ["latin"],
});

const SITE_NAME = "Next.js 16 Starter";
const TITLE = SITE_NAME;
const DESCRIPTION = "Minimal Next.js 16 starter template.";

export const metadata: Metadata = {
  metadataBase: new URL("https://fem-tech-book-club-landing-page.vercel.app"),
  icons: ["dark", "light"].map((theme) => ({
    media: `(prefers-color-scheme: ${theme})`,
    type: "image/svg+xml",
    url: `/images/favicon-${theme}.svg`,
  })),
  title: {
    template: `%s | ${SITE_NAME}`,
    default: TITLE,
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: TITLE,
    description: DESCRIPTION,
  },
};

type Props = {
  children: ReactNode;
};

const RootLayout: FC<Props> = ({ children }) => (
  <html
    className={clsx(
      "motion-safe:scroll-smooth",
      sansFont.variable,
      monoFont.variable,
    )}
    lang="en-US"
  >
    <body>{children}</body>
  </html>
);

export default RootLayout;
