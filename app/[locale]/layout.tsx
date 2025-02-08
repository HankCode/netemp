import "@app/globals.css";
import { cn } from "@lib/utils";
import { getMessages } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import localFont from "next/font/local";
import Header from "@/components/header";
import HeroBackground from "./_sections/_components/HeroBackground";
import Footer from "@/components/footer";
import { Inter, Open_Sans, Poppins } from "next/font/google";

const openSans = Open_Sans({ subsets: ["latin"] });

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
const inter = Inter({ subsets: ["latin"] });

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
          <div className="relative min-h-screen bg-white dark:bg-black">
            <HeroBackground />
            <div className="relative z-10">
              <Header />
              {children}
              <Footer />
            </div>
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
