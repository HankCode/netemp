import Container from "@/components/Container";
import HeadingKicker from "@/components/HeadingKicker";
import { Mail, MapPin, Phone } from "lucide-react";

export function HomeReadyConnect() {
  return (
    <Container className="relative lg:!pb-48" section>
      <div className="text-center">
        <HeadingKicker>
          <Mail className="w-4 h-4" />
          Get In Touch
        </HeadingKicker>
        <h1 className="relative max-w-4xl mx-auto">
          Ready to{" "}
          <span className="font-semibold bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block text-transparent bg-clip-text">
            Connect?
          </span>
        </h1>
        <p className="text-zinc-400 mt-6 max-w-3xl mx-auto text-lg">
          Reach out to any of our offices or contact us directly for immediate assistance.
          We&apos;re here to help you succeed.
        </p>
      </div>

      <div className="relative lg:mt-12 mt-10">
        <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          {/* Email Contact */}
          <div className="p-6 rounded-xl transition-all duration-300 bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-800 hover:to-gray-800 hover:shadow-lg hover:scale-[1.02]">
            <div className="text-primary border border-primary rounded-full p-3 w-fit mb-4">
              <Mail size={20} />
            </div>
            <h3 className="text-lg xl:text-xl text-white font-medium tracking-tighter mb-3">
              Send us an Email
            </h3>
            <p className="text-zinc-400 mb-6">
              Get in touch with our team for detailed inquiries, project discussions, or partnership
              opportunities.
            </p>
            <a
              href="mailto:info@3d-scandinavia.com"
              className="inline-flex items-center justify-center w-full px-6 py-3 bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 hover:from-indigo-500 hover:via-purple-400 hover:to-red-500 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <Mail className="mr-2 h-4 w-4" />
              info@3d-scandinavia.com
            </a>
          </div>

          {/* Phone Contact */}
          <div className="p-6 rounded-xl transition-all duration-300 bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-800 hover:to-gray-800 hover:shadow-lg hover:scale-[1.02]">
            <div className="text-primary border border-primary rounded-full p-3 w-fit mb-4">
              <Phone size={20} />
            </div>
            <h3 className="text-lg xl:text-xl text-white font-medium tracking-tighter mb-3">
              Call Headquarters
            </h3>
            <p className="text-zinc-400 mb-6">
              Speak directly with our team for immediate support, urgent inquiries, or to schedule a
              consultation.
            </p>
            <a
              href="tel:+48799024261"
              className="inline-flex items-center justify-center w-full px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-white font-medium rounded-lg transition-all duration-200"
            >
              <Phone className="mr-2 h-4 w-4" />
              (+48) 799 024 261
            </a>
          </div>
        </div>

        {/* Additional Contact Options */}
        <div className="mt-12 p-8 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 hover:from-gray-800 hover:to-gray-800 hover:shadow-lg transition-all duration-300 max-w-4xl mx-auto text-center">
          <h3 className="text-xl font-medium tracking-tighter text-white mb-4">
            Multiple Ways to Reach Us
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="flex items-center justify-center gap-2">
              <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-zinc-400">3 Office Locations</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Phone className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-zinc-400">Immediate Phone Support</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Mail className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-zinc-400">24h Email Response</span>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
