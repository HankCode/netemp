import "@app/globals.css";
import { cn } from "@lib/utils";
import { getMessages } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import localFont from "next/font/local";
import Header from "@/components/header";
import HeroBackground from "./_sections/_components/HeroBackground";
import Footer from "@/components/footer";
import { Poppins } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";
import { Metadata } from "next";
import ScreenSizeIndicator from "@/components/screen-size-indicator";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Add metadata export
export const metadata: Metadata = {
  title: "Nordedge | Digital Agency",
  description:
    "We craft all-inclusive digital solutions designed to give you an edge over your online competition.",
};

interface RootLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
  // Await the params before accessing properties
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0"
        />
      </head>
      <body className={cn("min-h-screen antialiased", poppins.className)}>
        <NextIntlClientProvider messages={messages}>
          <div className="relative min-h-screen">
            <HeroBackground />
            <div className="relative min-h-screen">
              <Header />
              {/* <Navbar /> */}
              {children}
              <Footer />
            </div>
          </div>
          <Toaster />
          <ScreenSizeIndicator />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
