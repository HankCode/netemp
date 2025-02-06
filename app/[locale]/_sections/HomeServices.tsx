import React from "react";
import { Briefcase, Users, Bot } from "lucide-react";
import Container from "@/components/Container";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  description?: string;
}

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
      <main className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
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
