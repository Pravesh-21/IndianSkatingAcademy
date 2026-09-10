import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery — ISA Athletes, Events & Championship Moments",
  description:
    "Browse the Indian Skating Academy gallery — championship rallies, speed skating competitions, artistic freestyle performances, national events, and behind-the-scenes training shots.",
  openGraph: {
    title: "ISA Gallery — Champions in Motion",
    description:
      "Photo gallery of ISA athletes competing at national and state levels across speed skating, artistic freestyle, slalom, and aggressive disciplines.",
    url: "https://indian-skating-academy.vercel.app/gallery",
  },
  alternates: {
    canonical: "https://indian-skating-academy.vercel.app/gallery",
  },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
