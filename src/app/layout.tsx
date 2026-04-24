import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Source_Sans_3 } from "next/font/google";



export const metadata: Metadata = {
  title: 'JTC Roofing Company | Luxury Roofing & Cladding',
  description: 'High-end roofing specialists for premium residential and architectural projects. Experts in VM Zinc, cladding, and architectural systems.',
  openGraph: {
    "title": "JTC Roofing Company",
    "description": "Luxury roofing and cladding specialists.",
    "siteName": "JTC Roofing Company",
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "JTC Roofing Company"
  },
};

const sourceSans3 = Source_Sans_3({
  variable: "--font-source-sans-3",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${sourceSans3.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
