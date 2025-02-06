import Container from "./Container";

// const footerLinks = [
//   { text: "About Us", href: "#" },
//   { text: "Services", href: "#" },
//   { text: "Contact", href: "#" },
//   { text: "Privacy Policy", href: "#" },
// ];

export default function Footer() {
  return (
    <footer className="bg-[#020305] text-white pt-3.5 pb-5">
      <Container>
        <div className="flex flex-col items-center space-y-2">
          <img src="/img/logo/nordedge_transp_whitex.png" className="w-36" alt="Nordedge logo" />

          {/* <nav>
            <ul className="flex flex-wrap justify-center gap-4 text-sm">
              {footerLinks.map((link) => (
                <li key={link.text}>
                  <a href={link.href} className="hover:text-gray-300 transition-colors">
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav> */}

          {/* <div className="flex space-x-4">
            {socialLinks.map((link) => (
              <a
                key={link.icon.name}
                href={link.href}
                className="text-white hover:text-gray-300 transition-colors"
              >
                <link.icon className="w-5 h-5" />
              </a>
            ))}
          </div> */}

          <div className="text-xs text-center text-muted-foreground">
            © {new Date().getFullYear()} Nordedge. All rights reserved.
          </div>
        </div>
      </Container>
    </footer>
  );
}
