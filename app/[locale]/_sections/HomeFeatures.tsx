"use client";

import Container from "@/components/Container";
import HeadingKicker from "@/components/HeadingKicker";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import Image from "next/image";
import React from "react";
import { useTranslations } from "next-intl";

interface ProductCardProps {
  imageSrc: string;
  title: string;
  description: string;
}

export default function HomeFeatures(): JSX.Element {
  const t = useTranslations("HomePage.features");

  return (
    <Container className="relative lg:!pb-32" section>
      <div className="relative max-w-2xl mx-auto text-center">
        <div className="relative z-10">
          <HeadingKicker>{t("heading-kicker")}</HeadingKicker>
          <h1 className="relative max-w-7xl mx-auto text-[40px] md:text-[50px] xl:text-[60px] font-medium leading-tight">
            {t("heading-1")} {/* <br className="hidden lg:block" /> */}
            <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
              {t("heading-2")}
            </span>
          </h1>
        </div>
        <div
          className="absolute inset-0 max-w-xs mx-auto h-44 blur-[118px]"
          style={{
            background:
              "linear-gradient(152.92deg, rgba(99, 102, 241, 0.2) 4.54%, rgba(79, 70, 229, 0.26) 34.2%, rgba(99, 102, 241, 0.1) 77.55%)",
          }}
        />
      </div>
      <div className="relative mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {["benefit-1", "benefit-2", "benefit-3"].map((benefitKey, index) => (
            <ProductCard
              key={index}
              imageSrc="/img/jordans.webp"
              title={t(`benefits.${benefitKey}.title`)}
              description={t(`benefits.${benefitKey}.description`)}
            />
          ))}
        </div>
      </div>
    </Container>
  );
}

const ProductCard: React.FC<ProductCardProps> = ({ imageSrc, title, description }) => {
  return (
    <div className="max-w-sm mx-auto md:max-w-full">
      <BackgroundGradient className="rounded-[22px] p-6 md:p-8 lg:p-10 h-full w-full bg-gradient-to-br from-gray-800 to-gray-900 pb-8">
        <Image src={imageSrc} alt={title} height={400} width={400} className="object-contain" />
        <p className="text-base sm:text-xl mt-4 mb-2 text-zinc-100 font-medium">{title}</p>
        <p className="text-sm text-zinc-400">{description}</p>
      </BackgroundGradient>
    </div>
  );
};
