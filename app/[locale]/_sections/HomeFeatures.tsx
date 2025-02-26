"use client";

import Container from "@/components/Container";
import HeadingKicker from "@/components/HeadingKicker";
import React from "react";
import { useTranslations } from "next-intl";
import { Users, Eye, Circle } from "lucide-react";

// Define the type for benefit items
type BenefitItem = {
  icon: React.ReactNode;
  title: string;
  desc: string;
};

// Define a type for our benefit keys
type BenefitKey = "benefit-1" | "benefit-2" | "benefit-3";

export default function HomeFeatures(): JSX.Element {
  const t = useTranslations("HomePage.features");

  // Create benefit items array with icons and translated content
  const benefitItems: BenefitItem[] = [
    {
      icon: <Circle size={24} />,
      title: t("benefits.benefit-1.title"),
      desc: t("benefits.benefit-1.description"),
    },
    {
      icon: <Eye size={24} />,
      title: t("benefits.benefit-2.title"),
      desc: t("benefits.benefit-2.description"),
    },
    {
      icon: <Users size={24} />,
      title: t("benefits.benefit-3.title"),
      desc: t("benefits.benefit-3.description"),
    },
  ];

  return (
    <Container className="relative lg:!pb-48" section>
      <div className="relative max-w-2xl mx-auto text-center">
        <div className="relative z-10">
          <HeadingKicker>{t("heading-kicker")}</HeadingKicker>
          <h1 className="relative max-w-7xl mx-auto text-[40px] md:text-[50px] xl:text-[60px] font-medium leading-tight">
            {t("heading-1")}{" "}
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
      <div className="relative lg:mt-12 mt-10">
        <ul className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {benefitItems.map((item, idx) => (
            <li
              key={idx}
              className="p-6 rounded-xl transition-all duration-300 bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-800 hover:to-gray-800 hover:shadow-lg hover:scale-[1.02]"
            >
              <div className="text-primary border border-primary rounded-full p-4 w-fit">
                {item.icon}
              </div>
              <h4 className="text-lg xl:text-xl text-white font-medium tracking-tighter mt-5">
                {item.title}
              </h4>
              <p className="text-zinc-400 mt-2">{item.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  );
}
