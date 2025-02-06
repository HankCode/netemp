import Container from "@/components/Container";
import { Archive, ArrowRight } from "lucide-react";
import Image from "next/image";
import ButtonGrid from "./_components/button-grid";
import ConsultationDialog from "@/components/consultation-dialog";
import { Button } from "@/components/ui/button";

const TypeBadge = ({ title, color }: { title: string; color: string }) => {
  return (
    <span className={`${color} rounded-full inline-block text-xs py-0.5 px-1.5`}>{title}</span>
  );
};

const ServiceCard = ({
  title,
  subTitle,
  categories,
  imageUrl,
}: {
  title: string;
  subTitle: string;
  categories: string[];
  imageUrl: string;
}) => {
  return (
    <div className="relative overflow-hidden rounded-lg shadow-lg h-[600px] group">
      <Image
        src={imageUrl || "/placeholder.svg"}
        alt={title}
        width={400}
        height={400}
        className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#020305] via-transparent to-transparent group-hover:from-purple-600 transition-all duration-1000 ease-out" />

      <div className="absolute inset-x-0 bottom-0 p-6 space-y-6">
        <div className="space-y-2">
          <h3>{title}</h3>
          <p className="text-sm text-gray-300">{subTitle}</p>
          <div className="flex flex-wrap gap-1">
            {categories.map((category, index) => (
              <span
                key={index}
                className="inline-block px-2 py-0.5 text-xs text-white bg-zinc-600 bg-opacity-50 rounded-full"
              >
                {category}
              </span>
            ))}
          </div>
        </div>
        <button className="text-white text-sm font-medium flex items-center space-x-1 group-hover:text-primary transition-colors duration-300">
          <span>Read More</span>
          <ArrowRight className="w-0 h-4 transition-all duration-300 group-hover:w-4 overflow-hidden" />
        </button>
      </div>
    </div>
  );
};

export default function USPStorylineSection() {
  return (
    <section className="">
      <Container section className="space-y-10">
        <div className="text-center">
          <h1 className="relative max-w-6xl mx-auto">
            Most agencies build websites.
            <br /> We build{" "}
            <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
              digital growth systems
            </span>
            .
          </h1>
          <p className="mt-6 text-lg max-w-2xl text-zinc-400 mx-auto">
            We design holistic digital ecosystems that drive traffic, convert leads, and fuel
            sustainable business growth.
          </p>
        </div>
        <div className="text-center">
          <ConsultationDialog
            button={
              // <EyeCatchingButton_v1 className="px-10 h-12 bg-white text-base">
              <Button variant="outline">
                {/* <Calendar className="mr-1.5 !h-5 !w-5" /> */}
                <Archive className="mr-1.5 !h-5 !w-5" />
                {/* {t("button")} */}
                Book a free consultation
              </Button>
            }
          />
        </div>
        {/* <div className="space-y-12 max-w-xl">
          <div>
            <div className="space-y-1">
              <h3>Discovery</h3>

              <h4>Intelligent Traffic Generation</h4>
              <p className="text-lg text-zinc-400">
                We start by expanding your digital reach. Our smart strategies ensure your business
                connects with a wider audience, setting the stage for exponential growth.
              </p>
            </div>
            <div className="space-x-1 mt-6">
              <TypeBadge title="SEO" color="bg-zinc-200" />
              <TypeBadge title="PPC" color="bg-zinc-200" />
              <TypeBadge title="Social Media" color="bg-zinc-200" />
            </div>
          </div>

          <div className="space-y-1">
            <h3>Creativity</h3>
            <div className="space-x-1">
              <TypeBadge title="Design" color="bg-zinc-200" />
              <TypeBadge title="Content" color="bg-zinc-200" />
              <TypeBadge title="Development" color="bg-zinc-200" />
            </div>
            <h4>Conversion Optimization</h4>
            <p className="text-lg text-zinc-400">
              Next, we refine your digital presence. By optimizing your branding and website, we
              transform casual visitors into loyal customers, maximizing every interaction.
            </p>
          </div>

          <div className="space-y-1">
            <h3>Perservation</h3>
            <div className="space-x-1">
              <TypeBadge title="Analytics" color="bg-zinc-200" />
              <TypeBadge title="Reporting" color="bg-zinc-200" />
              <TypeBadge title="Strategy" color="bg-zinc-200" />
            </div>
            <p className="text-lg text-zinc-400">
              The result? A powerful synergy of reach and conversion. Your business doesn't just
              find more customers—it resonates with them, creating meaningful connections that drive
              sustainable growth.
            </p>
          </div>
        </div> */}
        {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr"> */}
        {/* <ServiceCard
            title="Discovery"
            subTitle="Intelligent Traffic Generation"
            categories={[
              "Google SEO",
              "Content Marketing",
              "Social Media Strategy",
              "PPC Campaigns",
            ]}
            imageUrl="/img/services/discovery_deer.jpg"
          /> */}
        {/* <ServiceCard
            title="Creativity"
            subTitle="Improve First Impression"
            categories={["Logo Design", "Website Design", "Brand Design", "Custom Design"]}
            imageUrl="/img/services/creativity_lynx.jpg"
          />
          <ServiceCard
            title="Preservation"
            subTitle="AI-automatisation and Support"
            categories={["Intelligent AI-chatbot", "Automated Marketing", "Data Analysis"]}
            imageUrl="/img/services/discovery_deer.jpg"
          /> */}
        {/* </div> */}
      </Container>
    </section>
  );
}
