import type { Metadata, Viewport } from "next";
import "@/styles/global.css";
import { profile } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: profile.seo.defaultTitle,
    template: profile.seo.titleTemplate,
  },
  description: profile.seo.description,
  openGraph: {
    title: profile.seo.defaultTitle,
    description: profile.seo.description,
    type: "website",
    url: profile.siteUrl,
    siteName: profile.fullName,
  },
  twitter: {
    card: "summary_large_image",
    title: profile.seo.defaultTitle,
    description: profile.seo.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f8faf6",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
