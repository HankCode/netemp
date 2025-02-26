"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { NavLink } from "../header/navlink";
import { type Service_Item } from "@/lib/constants";

const transition = {
  type: "spring",
  mass: 0.5,
  damping: 11.5,
  stiffness: 100,
  restDelta: 0.001,
  restSpeed: 0.001,
};

export const MenuItem = ({
  setActive,
  active,
  item,
  children,
}: {
  setActive: (item: string) => void;
  active: string | null;
  item: string;
  children?: React.ReactNode;
}) => {
  return (
    <div onMouseEnter={() => setActive(item)} className="relative ">
      <motion.p transition={{ duration: 0.3 }} className="">
        <NavLink className="cursor-pointer flex items-center" href="#">
          {item}
          <ChevronDown className="size-5 pl-1" />
        </NavLink>
      </motion.p>
      {active !== null && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={transition}
        >
          {active === item && (
            <div className="absolute top-[calc(100%_+_1.2rem)] left-1/2 transform -translate-x-1/2 pt-4">
              <motion.div
                transition={transition}
                layoutId="active" // layoutId ensures smooth animation
                className="bg-gradient-to-b from-[#020305]/90 to-[#020305]/100 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/[0.2] shadow-xl"
              >
                <motion.div
                  layout // layout ensures smooth animation
                  className="w-max h-full p-4"
                >
                  {children}
                </motion.div>
              </motion.div>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
};

export const Menu = ({
  setActive,
  children,
}: {
  setActive: (item: string | null) => void;
  children: React.ReactNode;
}) => {
  return (
    <nav
      onMouseLeave={() => setActive(null)} // resets the state
      className="relative rounded-full border border-transparent shadow-input flex justify-center space-x-4 py-6"
    >
      {children}
    </nav>
  );
};

export const ProductItem = ({
  title,
  desc,
  href,
  image,
  active,
}: {
  title: string;
  desc: string;
  href: string;
  image: string;
  active: boolean;
}) => {
  // Wrapper component - either Link or div based on active status
  const Wrapper = ({ children }: { children: React.ReactNode }) => {
    return active ? (
      <Link href={href} className="flex space-x-4 items-center group">
        {children}
      </Link>
    ) : (
      <div className="flex space-x-4 items-center cursor-not-allowed">{children}</div>
    );
  };

  return (
    <Wrapper>
      <div className="relative flex-shrink-0">
        <Image
          src={image}
          width={150}
          height={80}
          alt={title}
          className={`rounded-md shadow-2xl border-2 border-transparent ${
            active ? "group-hover:border-indigo-500 transition-all" : "opacity-70"
          }`}
        />
        {!active && (
          <div className="absolute top-2 left-2 text-white text-xs px-2 bg-primary py-1 rounded">
            Coming soon
          </div>
        )}
      </div>
      <div>
        <h4 className={`text-xl font-medium mb-1 ${active ? "text-white" : "text-zinc-500"}`}>
          {title}
        </h4>
        <p
          className={`text-sm max-w-[14rem] ${
            active ? "text-neutral-400 group-hover:text-neutral-200" : "text-zinc-600"
          }`}
        >
          {desc}
        </p>
      </div>
    </Wrapper>
  );
};

export const HoveredLink = ({ children, ...rest }: any) => {
  return (
    <Link {...rest} className="text-neutral-700 dark:text-neutral-200 hover:text-black ">
      {children}
    </Link>
  );
};
