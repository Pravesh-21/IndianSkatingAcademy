import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enquiry — Ask ISA About Programs, Batches & Admissions",
  description:
    "Have a question about ISA programs, batch schedules, or fees? Fill out our enquiry form or chat directly with a coach on WhatsApp. We respond within 24 hours.",
  openGraph: {
    title: "Contact ISA — Program Enquiries & Coaching Questions",
    description:
      "Reach out to the Indian Skating Academy team. We're happy to guide you through program selection, batch timings, and enrollment.",
    url: "https://indian-skating-academy.vercel.app/join",
  },
  alternates: {
    canonical: "https://indian-skating-academy.vercel.app/join",
  },
};

export default function JoinLayout({ children }: { children: React.ReactNode }) {
  return children;
}
