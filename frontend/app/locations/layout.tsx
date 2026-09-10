import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Training Locations — ISA Rinks in Nagpur & Thane",
  description:
    "Indian Skating Academy operates at multiple premium rinks: Korum Mall Arena (indoor), Eastern Express Track (200m banked outdoor), and Ajmera Treon Hub. Find your nearest ISA location.",
  openGraph: {
    title: "ISA Training Locations — Premium Rinks Across the Region",
    description:
      "Find your nearest ISA rink. Indoor arenas, outdoor tracks, and community hubs — all with professional-grade facilities for competitive inline skating.",
    url: "https://indian-skating-academy.vercel.app/locations",
  },
  alternates: {
    canonical: "https://indian-skating-academy.vercel.app/locations",
  },
};

export default function LocationsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
