import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact ISA — Reach the Indian Skating Academy Team",
  description:
    "Get in touch with Indian Skating Academy. Call us at +91 7447444707, email info@skatingacademy.in, or visit our rink. We'd love to hear from you.",
  openGraph: {
    title: "Contact Indian Skating Academy",
    description:
      "Reach the ISA team by phone, email, or in person. Located near NIT Ground, Nagpur.",
    url: "https://indian-skating-academy.vercel.app/contact",
  },
  alternates: {
    canonical: "https://indian-skating-academy.vercel.app/contact",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
