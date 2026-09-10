import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About ISA — Founder, Coaches & India's Premier Skating Legacy",
  description:
    "Learn about Gajendra Bansod, the founder of Indian Skating Academy, our world-class coaching team, and the 15-year legacy of producing national and international skating champions.",
  openGraph: {
    title: "About ISA — Founder, Coaches & ISA's Legacy",
    description:
      "Meet the team behind India's premier inline skating institution. 250+ athletes trained, 60+ national medals, 15+ years of excellence.",
    url: "https://indian-skating-academy.vercel.app/about",
  },
  alternates: {
    canonical: "https://indian-skating-academy.vercel.app/about",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
