import { Rocket, BarChart, FileText, Zap, Search, BrainCircuit } from "lucide-react";

export type TeamMember = {
  name: string;
  role: string;
  email: string;
  image: string;
  avatarImg: string;
  linkedin: string;
};

export type Service_Item = {
  href: string;
  label: string;
  desc: string;
  image: string;
  active: boolean;
};

export const team: TeamMember[] = [
  {
    name: "Johan Åberg",
    role: "COO / SEO & Analytics Expert",
    email: "johan@nordedge.se",
    image: "/img/team/johan.webp",
    avatarImg: "/img/avatars/johan.png",
    linkedin: "https://www.linkedin.com/in/johan-åberg-1b1b1b1b1/",
  },
  {
    name: "Christopher Johnson",
    role: "Photographer / SEO & Analytics Expert",
    email: "christopher@nordedge.se",
    image: "/img/team/christoffer.webp",
    avatarImg: "/img/avatars/christopher.png",
    linkedin: "https://www.linkedin.com/in/christopher-johnson-1b1b1b1b1/",
  },
  {
    name: "Andreas Alnatour",
    role: "Photographer / SEO & Analytics Expert",
    email: "andreas@nordedge.se",
    image: "/img/team/andreas.webp",
    avatarImg: "/img/avatars/andreas.png",
    linkedin: "https://www.linkedin.com/in/andreas-alnatour-1b1b1b1b1/",
  },
  {
    name: "Daniel Alnatour",
    role: "SEO & Analytics Expert",
    email: "daniel@nordedge.se",
    image: "/img/team/daniel.webp",
    avatarImg: "/img/avatars/johan.png",
    linkedin: "https://www.linkedin.com/in/daniel-alnatour-1b1b1b1b1/",
  },
  // {
  //   name: "Henrik Näsmark",
  //   role: "Web Developer & UX/UI Designer",
  //   email: "henrik@nordedge.se",
  //   image: "/img/team/henrik.webp",
  // },
  {
    name: "Johan Åberg",
    role: "COO / SEO & Analytics Expert",
    email: "johan@nordedge.se",
    image: "/img/team/johan.webp",
    avatarImg: "/img/avatars/johan.png",
    linkedin: "https://www.linkedin.com/in/johan-åberg-1b1b1b1b1/",
  },
  {
    name: "Johan Åberg",
    role: "COO / SEO & Analytics Expert",
    email: "johan@nordedge.se",
    image: "/img/team/johan.webp",
    avatarImg: "/img/avatars/johan.png",
    linkedin: "https://www.linkedin.com/in/johan-åberg-1b1b1b1b1/",
  },
  {
    name: "Johan Åberg",
    role: "COO / SEO & Analytics Expert",
    email: "johan@nordedge.se",
    image: "/img/team/johan.webp",
    avatarImg: "/img/avatars/johan.png",
    linkedin: "https://www.linkedin.com/in/johan-åberg-1b1b1b1b1/",
  },
];

export const navlinks = [
  {
    href: "/",
    label: "Hem",
  },
  {
    href: "/about",
    label: "About us",
  },
  // {
  //   href: "/services",
  //   label: "Link 1",
  // },
  // {
  //   href: "/contact",
  //   label: "Link 2",
  // },
];

export const service_items = [
  {
    href: "/seo",
    label: "SEO-tjänster",
    desc: "Vi ökar din synlighet på nätet och få dig att rakna högt på Google genom våra moderna SEO-tekniker.",
    image: "/img/services/seo.webp",
    active: true,
  },
  {
    href: "/analytics",
    label: "Design & webbutveckling",
    desc: "Vi skapar funktionella och snygga webblösningar som lyfter ditt varumärke och konverterar besökare till kunder.",
    image: "/img/services/seo.webp",
    active: false,
  },
  {
    href: "/marketing",
    label: "Digital Marknadsföring",
    desc: "Vi hjälper dig att synas på Google och öka din synlighet på nätet.",
    image: "/img/services/seo.webp",
    active: false,
  },
];

export const ai_features = [
  {
    icon: <Rocket className="w-6 h-6" />,
    title: "AI SEO",
    desc: "Improve your website’s ranking with AI-powered search engine optimization.",
  },
  {
    icon: <BarChart className="w-6 h-6" />,
    title: "AEO",
    desc: "Optimize for answer engines like voice assistants and AI-driven searches.",
  },
  {
    icon: <FileText className="w-6 h-6" />,
    title: "AI-Generated Content",
    desc: "Create high-quality, engaging content automatically with AI.",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Real-Time Analysis & Automation",
    desc: "Get instant insights and automate key SEO tasks efficiently.",
  },
  {
    icon: <Search className="w-6 h-6" />,
    title: "Search Intent Optimization",
    desc: "Align content with user intent to boost visibility and engagement.",
  },
  {
    icon: <BrainCircuit className="w-6 h-6" />,
    title: "Predictive & Adaptive SEO",
    desc: "Leverage AI to predict trends and adapt strategies in real-time.",
  },
];
