import "@app/globals.css";
import { cn } from "@lib/utils";
import { getMessages } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import localFont from "next/font/local";
import Header from "@/components/header";
import HeroBackground from "./_sections/_components/HeroBackground";
import Footer from "@/components/footer";
import { Inter, Open_Sans, Poppins } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";
import { Metadata } from "next";
import { Navbar } from "@/components/new-nav";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const StyreneFont = localFont({
  src: [
    {
      path: "./StyreneB-Bold.otf",
      weight: "700",
      style: "bold",
    },
    {
      path: "./StyreneA-Medium.otf",
      weight: "500",
      style: "medium",
    },
    {
      path: "./StyreneA-Regular.otf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-mcqueen",
});

// Add metadata export
export const metadata: Metadata = {
  title: "Nordedge | Digital Agency",
  description:
    "We craft all-inclusive digital solutions designed to give you an edge over your online competition.",
};

export default async function RootLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0"
        />
      </head>
      <body className={cn("min-h-screen bg-background antialiased", poppins.className)}>
        <NextIntlClientProvider messages={messages}>
          <div className="relative min-h-screen bg-transparent dark:bg-transparent">
            <HeroBackground />
            <div className="relative min-h-screen">
              <Header />
              {/* <Navbar /> */}
              {children}
              <Footer />
            </div>
          </div>
          <Toaster />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
