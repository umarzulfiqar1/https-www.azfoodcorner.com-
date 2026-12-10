import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CartDrawer } from "@/components/cart-drawer";
import { OrderTypeModal } from "@/components/order-type-modal";
import { FloatingActions } from "@/components/floating-actions";
import { site } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.azfoodcorner.com"),
  title: {
    default: "AZ Food Corner — Fast Delivery · Good Food · Great Mood",
    template: "%s | AZ Food Corner",
  },
  description: site.description,
  keywords: [
    "AZ Food Corner",
    "pizza Karachi",
    "fast food delivery Karachi",
    "deals",
    "burgers",
    "zinger",
    "pasta",
    "Gulshan-e-Johar",
  ],
  openGraph: {
    type: "website",
    title: "AZ Food Corner",
    description: site.description,
    url: "https://www.azfoodcorner.com",
    siteName: site.name,
    images: [site.logo],
  },
  twitter: {
    card: "summary_large_image",
    title: "AZ Food Corner",
    description: site.description,
    images: [site.logo],
  },
};

export const viewport: Viewport = {
  themeColor: "#B51217",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-full font-sans antialiased">
        <Providers>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[200] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to content
          </a>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main id="content" className="flex flex-1 flex-col">
              {children}
            </main>
            <SiteFooter />
          </div>
          <CartDrawer />
          <OrderTypeModal />
          <FloatingActions />
        </Providers>
      </body>
    </html>
  );
}
