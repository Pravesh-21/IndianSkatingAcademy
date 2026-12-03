import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skating Programs — Speed, Artistic, Slalom & Aggressive | ISA",
  description:
    "Explore ISA's training programs: Speed Skating (Ages 8–25), Artistic Freestyle (Ages 6–18), Slalom (Ages 10–22), and Aggressive/Stunt (Ages 12–25). Mon–Sat batches. Enquire today.",
  openGraph: {
    title: "ISA Training Programs — Speed, Artistic, Slalom & Aggressive Skating",
    description:
      "Four elite disciplines. World-class coaches. Structured batches from beginner to national competition level. Enroll at ISA today.",
    url: "https://indian-skating-academy.vercel.app/programs",
  },
  alternates: {
    canonical: "https://indian-skating-academy.vercel.app/programs",
  },
};

export default function ProgramsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
