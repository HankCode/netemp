"use client";

import { useTranslations } from "next-intl";
import { SparklesIcon } from "./sparkles-icon";

export default function ButtonGrid() {
  const t = useTranslations("HomePage.about.grid-services");

  const services = [
    {
      color: "text-orange-500",
      key: "service-1.title",
    },
    {
      color: "text-purple-500",
      key: "service-2.title",
    },
    {
      color: "text-green-500",
      key: "service-3.title",
    },
    // {
    //   color: "text-blue-500",
    //   key: "service-4.title",
    // },
  ];

  return (
    <div className="w-full px-4">
      <div className="flex flex-col lg:flex-row max-w-3xl mx-auto gap-4 justify-center items-center flex-wrap">
        {services.map((item, index) => (
          <div key={index} className="flex justify-center items-center">
            <button className="inline-flex items-center justify-center gap-2 md:px-6 md:py-2.5 px-3 py-2 rounded-full transition-colors bg-gradient-to-br from-gray-800 to-gray-900 hover:scale-105">
              <span className={`flex items-center justify-center w-5 h-5 ${item.color}`}>
                <SparklesIcon className="w-4 h-4" />
              </span>
              <span className="text-white text-sm font-medium whitespace-nowrap">
                {t(item.key)}
              </span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
