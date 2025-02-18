import React from "react";
import { Briefcase, Users, Bot } from "lucide-react";
import Container from "@/components/Container";
import { BackgroundGradient } from "@/components/ui/background-gradient";
import Image from "next/image";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  description?: string;
}

interface Product {
  imageSrc: string;
  title: string;
  description: string;
  price: string;
}

const ProductCard = ({ imageSrc, title, description, price }: Product) => {
  return (
    <BackgroundGradient className="rounded-[22px] max-w-sm p-4 sm:p-10 bg-white dark:bg-zinc-900">
      <Image src={imageSrc} alt={title} height={400} width={400} className="object-contain" />
      <p className="text-base sm:text-xl text-black mt-4 mb-2 dark:text-neutral-200">{title}</p>
      <p className="text-sm text-neutral-600 dark:text-neutral-400">{description}</p>
      <button className="rounded-full pl-4 pr-1 py-1 text-white flex items-center space-x-1 bg-black mt-4 text-xs font-bold dark:bg-zinc-800">
        <span>Buy now </span>
        <span className="bg-zinc-700 rounded-full text-[0.6rem] px-2 py-0 text-white">
          ${price}
        </span>
      </button>
    </BackgroundGradient>
  );
};

const products: Product[] = [
  {
    imageSrc: "/img/jordans.webp",
    title: "Air Jordan 4 Retro Reimagined",
    description:
      "The Air Jordan 4 Retro Reimagined Bred will release on Saturday, February 17, 2024. Your best opportunity to get these right now is by entering raffles and waiting for the official releases.",
    price: "100",
  },
  {
    imageSrc: "/img/jordans.webp",
    title: "Air Jordan 4 Retro Reimagined",
    description:
      "The Air Jordan 4 Retro Reimagined Bred will release on Saturday, February 17, 2024. Your best opportunity to get these right now is by entering raffles and waiting for the official releases.",
    price: "100",
  },
  // {
  //   imageSrc: "/img/jordans.webp",
  //   title: "Air Jordan 4 Retro Reimagined",
  //   description:
  //     "The Air Jordan 4 Retro Reimagined Bred will release on Saturday, February 17, 2024. Your best opportunity to get these right now is by entering raffles and waiting for the official releases.",
  //   price: "100",
  // },
];

function ServiceCard({ icon, title, description, subtitle }: ServiceCardProps) {
  return (
    <div className="">
      <h2 className="">{title}</h2>
      <h3>{subtitle}</h3>
      <p className="">{description}</p>
    </div>
  );
}

export default function HomeServices() {
  return (
    <Container section>
      <main className="text-white container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1>Core Services</h1>
          <p className="text-subdued max-w-prose mx-auto">
            We combine intelligent traffic generation with conversion optimization to create a
            complete digital growth system.
          </p>
        </div>
        <div className="grid gap-16 md:grid-cols-2 lg:grid-cols-3 mt-16">
          <ServiceCard
            icon={<Briefcase size={32} />}
            title="Traffic generation"
            // description="We help you attract meaningful, high-quality traffic to your website, social media, and digital platforms. Through advanced strategies and modern techniques, we ensure your business is seen by the right audience—boosting your digital presence and reaching customers who matter."
          />
          <ServiceCard
            icon={<Users size={32} />}
            title="Lead conversion"
            // description="Once your audience arrives, we turn engagement into action. By creating elegant, user-friendly digital experiences, we optimize your website, social media, and online campaigns to convert visitors into loyal customers. Our focus is on making every interaction count, driving real results that matter for your business."
          />
          <ServiceCard
            icon={<Bot size={32} />}
            title="Customer perservation"
            // description="Transform your customer experience with intelligent automation. Our AI solutions deliver 24/7 support and personalized interactions at scale. From smart chatbots to automated workflows, we help you maintain exceptional service while reducing operational costs—ensuring every customer receives immediate, accurate, and consistent support."
          />
        </div>
      </main>
    </Container>
  );
}
