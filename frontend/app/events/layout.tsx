import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events & Competitions — ISA Championships & Workshops",
  description:
    "Upcoming and past ISA events: summer speed camps, inter-academy championships, freestyle masterclasses, national qualifiers, and foundation day celebrations. Stay updated.",
  openGraph: {
    title: "ISA Events — Competitions, Camps & Championships",
    description:
      "From national qualifiers to ISA's own inter-academy championship — stay up to date on all upcoming and past events.",
    url: "https://indian-skating-academy.vercel.app/events",
  },
  alternates: {
    canonical: "https://indian-skating-academy.vercel.app/events",
  },
};

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
