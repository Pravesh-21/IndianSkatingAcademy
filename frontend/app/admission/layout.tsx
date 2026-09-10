import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admission & Registration — Join the Indian Skating Academy",
  description:
    "Ready to start skating? Complete ISA's admission process online. Register for Speed Skating, Artistic Freestyle, Slalom, or Aggressive/Stunt programs. Limited seats per batch.",
  openGraph: {
    title: "Join ISA — Admission & Program Registration",
    description:
      "Register for India's premier inline skating academy. Choose your discipline, fill your details, and take the first step toward becoming a champion.",
    url: "https://indian-skating-academy.vercel.app/admission",
  },
  alternates: {
    canonical: "https://indian-skating-academy.vercel.app/admission",
  },
};

export default function AdmissionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
