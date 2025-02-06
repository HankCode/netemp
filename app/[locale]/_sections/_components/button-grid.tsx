"use client";

import { SparklesIcon } from "./sparkles-icon";

export default function ButtonGrid() {
  return (
    <div className="w-full px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 max-w-3xl mx-auto gap-4">
        {[
          { text: "SEO Services", color: "text-orange-500" },
          { text: "Digital Content", color: "text-purple-500" },
          { text: "Custom Design", color: "text-green-500" },
          { text: "Web Development", color: "text-blue-500" },
        ].map((item, index) => (
          <div key={index} className="flex justify-center items-center">
            <button className="max-w-[200px] min-w-[160px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full transition-colors bg-gradient-to-br from-gray-800 to-gray-900 hover:scale-105">
              <span className={`flex items-center justify-center w-5 h-5 ${item.color}`}>
                <SparklesIcon className="w-4 h-4" />
              </span>
              <span className="text-white text-sm font-medium whitespace-nowrap">{item.text}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
