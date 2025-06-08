import Container from "./Container";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const footerLinks = [
  { text: "About Us", href: "/about" },
  { text: "Services", href: "/services" },
  { text: "Contact", href: "/contact" },
  { text: "Privacy Policy", href: "/privacy" },
];

const contactInfo = [
  {
    icon: Phone,
    text: "+46(0)60- 19 99 30",
    href: "tel:+46060199930",
  },
  {
    icon: Mail,
    text: "info@sprent.com",
    href: "mailto:info@sprent.com",
  },
  {
    icon: MapPin,
    text: "Terminalvägen 30, 861 36 Timrå, Sweden",
    href: "https://www.google.com/maps/place/Sprent+AB/@62.4995886,17.3360847,17z/data=!3m1!4b1!4m6!3m5!1s0x46645fbf0cd94c1b:0xb28358ab15007031!8m2!3d62.4995886!4d17.3386596!16s%2Fg%2F11j4frhytt?hl=sv&entry=ttu&g_ep=EgoylgI1lgEyOS4xIKXlgSoASAFQAw%3D%3D",
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#020305] text-white pt-12 pb-6">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Logo & Company Info */}
          <div className="flex flex-col items-center lg:items-start space-y-4">
            <img
              src="/img/logo/nordedge_transp_whitex.png"
              className="w-40 hover:scale-105 transition-transform duration-300"
              alt="Nordedge logo"
            />
            <p className="text-sm text-zinc-400 text-center lg:text-left max-w-sm leading-relaxed">
              Innovative solutions for modern businesses. Building the future together.
            </p>
          </div>

          {/* Quick Links & Contact Info Container */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 text-center lg:text-left">
            {/* Quick Links */}
            <div className="flex flex-col items-center lg:items-start space-y-4">
              <h3 className="text-sm font-semibold text-white mb-2">Quick Links</h3>
              <nav>
                <ul className="flex flex-col space-y-2">
                  {footerLinks.map((link) => (
                    <li key={link.text}>
                      <Link
                        href={link.href}
                        className="text-sm text-zinc-400 hover:text-white transition-colors duration-200"
                      >
                        {link.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col items-center lg:items-start space-y-4">
              <h3 className="text-sm font-semibold text-white mb-2">Get in Touch</h3>
              <div className="space-y-3">
                {contactInfo.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    target={item.icon === MapPin ? "_blank" : undefined}
                    rel={item.icon === MapPin ? "noopener noreferrer" : undefined}
                    className="flex items-center justify-center lg:justify-start space-x-2 text-sm text-zinc-400 hover:text-white transition-colors duration-200 group"
                  >
                    <item.icon className="w-4 h-4 flex-shrink-0 group-hover:scale-110 transition-transform duration-200" />
                    <span className="text-xs lg:text-sm">{item.text}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-6">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-2 lg:space-y-0">
            <div className="text-xs text-zinc-500">
              © {new Date().getFullYear()} Nordedge. All rights reserved.
            </div>
            <div className="flex items-center space-x-4 text-xs text-zinc-500">
              <Link href="/terms" className="hover:text-zinc-400 transition-colors">
                Terms of Service
              </Link>
              <span>•</span>
              <Link href="/privacy" className="hover:text-zinc-400 transition-colors">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
