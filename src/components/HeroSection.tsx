import Image from "next/image";
import Link from "next/link";
import FormPrenotazione from "./FormPrenotazione";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.png"
          alt="Hotel 2000 Monsano – esterno della struttura con illuminazione professionale serale"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-container mx-auto px-6 w-full text-white text-center pb-24">
        <div className="max-w-3xl mx-auto mb-12">
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight tracking-tight drop-shadow-md">
            Hotel 2000<br/>Comfort e praticità a Monsano
          </h1>
          <p className="text-lg md:text-2xl leading-relaxed opacity-95 drop-shadow">
            A pochi minuti da Jesi, ideale per lavoro e relax. La base perfetta per il tuo soggiorno nelle Marche.
          </p>
        </div>
      </div>

      {/* Booking form assoluto in basso */}
      <div className="absolute bottom-0 left-0 w-full px-6 translate-y-1/2 z-20">
        <div className="max-w-container mx-auto">
          <FormPrenotazione compact />
        </div>
      </div>
    </section>
  );
}
