import type { LogoId } from "@/components/LogoArt";

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  logo: LogoId;
  website: string;
  brandBackground: string;
  whiteLogo?: boolean;
  /** Element id for in-page links (e.g. the company names in the hero). */
  anchor?: string;
}

export interface ProjectItem {
  title: string;
  description: string;
  tech: string[];
  logo: LogoId;
  href?: string;
}

// Add new entries at the top of either list to keep the site chronological.
export const experiences: ExperienceItem[] = [
  {
    company: "Tesla",
    anchor: "tesla",
    role: "Software Engineer Intern",
    period: "Jan 2027 – Apr 2027",
    logo: "tesla",
    website: "https://www.tesla.com/",
    brandBackground: "linear-gradient(135deg, #8f0a14 0%, #e31937 58%, #ff4d5a 100%)",
    whiteLogo: true,
  },
  {
    company: "Nokia",
    anchor: "nokia",
    role: "Software Engineer Intern",
    period: "Sept 2026 – Dec 2026",
    logo: "nokia",
    website: "https://www.nokia.com/",
    brandBackground: "linear-gradient(135deg, #03175f 0%, #005aff 58%, #6da8ff 100%)",
    whiteLogo: true,
  },
  {
    company: "Ciena Corporation",
    anchor: "ciena",
    role: "ASIC Design and Verification Hardware Intern",
    period: "Jan 2025 – Aug 2025",
    logo: "ciena",
    website: "https://www.ciena.com/",
    brandBackground: "linear-gradient(135deg, #75050b 0%, #d71920 58%, #ff625d 100%)",
    whiteLogo: true,
  },
  {
    company: "Ford Motor Company",
    anchor: "ford",
    role: "Vehicle Software Engineer Intern",
    period: "Sept 2024 – Dec 2024",
    logo: "ford",
    website: "https://www.ford.com/",
    brandBackground: "linear-gradient(135deg, #020611 0%, #0b2d5b 58%, #1269b0 100%)",
  },
  {
    company: "Ford Motor Company",
    role: "Vehicle Software Engineer Intern",
    period: "Jan 2024 – Apr 2024",
    logo: "ford",
    website: "https://www.ford.com/",
    brandBackground: "linear-gradient(135deg, #020611 0%, #0b2d5b 58%, #1269b0 100%)",
  },
  {
    company: "MASV Inc.",
    role: "Software Engineer Intern",
    period: "May 2023 – Aug 2023",
    logo: "masv",
    website: "https://massive.io/",
    brandBackground: "linear-gradient(135deg, #040b10 0%, #0a4258 58%, #149cb5 100%)",
  },
];

export const projects: ProjectItem[] = [
  {
    title: "HeartAI",
    description: "AI-powered cardiac CT analysis and interactive 3D heart reconstruction.",
    tech: ["Python", "PyTorch", "MONAI", "3D Slicer"],
    logo: "heartai",
    href: "https://github.com/ahmadsobohhh/HeartAI",
  },
  {
    title: "Kalim",
    description: "Dialectal Arabic speaking app with an AI conversation partner.",
    tech: ["React Native", "Python", "OpenAI"],
    logo: "kalim",
  },
  {
    title: "PlayVer",
    description: "Sports meetup platform for local teens to organize pickup games.",
    tech: ["Next.js", "Supabase"],
    logo: "playver",
    href: "https://github.com/Playver/playver",
  },
  {
    title: "Encrypted",
    description: "End-to-end encrypted web chatrooms with signed media exchange.",
    tech: ["Node.js", "Express"],
    logo: "encrypted",
    href: "https://github.com/ahmadsobohhh/Encrypted",
  },
  {
    title: "LettuceEat",
    description: "Group meal planning — first place at uOttaHack.",
    tech: ["React", "Node.js", "Gemini API"],
    logo: "lettuceeat",
    href: "https://lettuceeat-six.vercel.app/",
  },
  {
    title: "CryptoPulse",
    description: "Serverless crypto price alerts with Lambda, DynamoDB, and SNS.",
    tech: ["AWS", "TypeScript"],
    logo: "cryptopulse",
    href: "https://github.com/ahmadsobohhh/CryptoPriceAlerting",
  },
];
