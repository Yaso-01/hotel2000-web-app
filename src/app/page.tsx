import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import ServiziSection from "@/components/ServiziSection";
import CamereSection from "@/components/CamereSection";
import RistoranteSection from "@/components/RistoranteSection";
import MappaSection from "@/components/MappaSection";
import RecensioniSection from "@/components/RecensioniSection";
import CtaSection from "@/components/CtaSection";

export const metadata: Metadata = {
  title: "Hotel 2000 Monsano | Hotel vicino Jesi – Camere e Ristorante",
  description:
    "Hotel 2000 a Monsano (AN), a pochi minuti da Jesi. Camere confortevoli, ristorante con cucina marchigiana, Wi-Fi e parcheggio gratuiti. Prenota direttamente.",
  keywords: [
    "hotel Monsano",
    "hotel Jesi",
    "hotel Marche",
    "hotel business Ancona",
    "hotel vicino autostrada A14",
    "hotel zona industriale Jesi",
    "pernottamento Monsano",
  ],
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServiziSection />
      <CamereSection />
      <RistoranteSection />
      <MappaSection />
      <RecensioniSection />
      <CtaSection />
    </>
  );
}
