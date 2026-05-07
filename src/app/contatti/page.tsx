import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FormPrenotazione from "@/components/FormPrenotazione";

export const metadata: Metadata = {
  title: "Contatti e Prenotazioni | Hotel 2000 Monsano",
  description:
    "Contatta Hotel 2000 a Monsano per prenotazioni e informazioni. Telefono, email, mappa e form di prenotazione online.",
  alternates: { canonical: "/contatti" },
};

export default function ContattiPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[360px] flex items-center justify-center overflow-hidden">
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAIgNZHBQdxjXFEN9H-4Tuxj_5enOnkE9ZIwAAI4x1j_o4kNJWHPgSc2VAVZS29WnnIdQTs5PcLrU2ZLIPj5BE3FXjTqEdK1BboIZ-Hl0i84fDUIZR5_-wIZ9ttPNjmT1kZPbIcKMXGt1X1TOkQsKSZCALm4dpJV6cmymBu7DLgGT1ef66eTtzLHkx8apxF6ohdRxJ6OpwCAuEoZq-lmhHLf0MZst9I9uACWrNKR3myhc3Ln3s8TTlwlLXO8HtMhwGEVMmOauJAyA"
          alt="Esterno Hotel 2000 Monsano – facciata moderna con architettura pulita"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 text-center">
          <h1 className="text-6xl font-black text-white tracking-tight">Contatti</h1>
          <div className="mt-4 h-1 w-24 bg-[#fbc02d] mx-auto" />
        </div>
      </section>

      {/* Contatti + Form */}
      <section className="max-w-container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Info */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            <div>
              <h2 className="text-3xl font-black mb-4">Mettiti in contatto</h2>
              <p className="text-zinc-500 text-lg leading-relaxed">
                Il nostro team è a tua disposizione per qualsiasi richiesta di prenotazione o informazione
                sui nostri servizi a Monsano.
              </p>
            </div>
            <div className="space-y-6">
              {[
                { icon: "location_on", label: "Indirizzo", value: "Via del Commercio, Monsano (AN)", href: null },
                { icon: "call", label: "Telefono", value: "+39 0731 000000", href: "tel:+390731000000" },
                { icon: "mail", label: "Email", value: "info@hotel2000.it", href: "mailto:info@hotel2000.it" },
              ].map((item) => (
                <div key={item.icon} className="flex items-start gap-4">
                  <div className="bg-zinc-100 p-3 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-primary text-2xl">{item.icon}</span>
                  </div>
                  <div>
                    <p className="font-bold text-sm mb-1">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-zinc-500 text-sm hover:text-primary transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-zinc-500 text-sm">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-6 border-t border-zinc-200">
              <p className="font-bold text-sm mb-3">Seguici sui social</p>
              <div className="flex gap-3">
                <Link
                  href="#"
                  className="w-10 h-10 bg-black flex items-center justify-center text-white hover:bg-[#fbc02d] hover:text-black transition-all"
                  aria-label="Facebook"
                >
                  <span className="material-symbols-outlined text-xl">public</span>
                </Link>
                <Link
                  href="#"
                  className="w-10 h-10 bg-black flex items-center justify-center text-white hover:bg-[#fbc02d] hover:text-black transition-all"
                  aria-label="Instagram"
                >
                  <span className="material-symbols-outlined text-xl">share</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 p-8 md:p-12">
            <h2 className="text-2xl font-black mb-6">Richiesta di Prenotazione</h2>
            <FormPrenotazione />
          </div>
        </div>
      </section>

      {/* Mappa */}
      <section className="w-full h-[480px] bg-zinc-200 relative">
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKQrEENjC0wmk5PqyWtJm8zVlaXYY7fVCsP2QyzT6nv0TrauHGH3q6RFvhnBtY3F9hUlSW5GOyVzfrDQng0Q-FApxszDArccTHVVHOmxJD1cwGlHtpHyqX3UO8YhKmiVSv6P1Aprpn0z7Ty9vpBGK4ZuNVTZKbXiaIUoWw-UUzMKg8hWbOHQ6Wb5c5Rbn4_v4qB3wnXxYwLestSow5q-3v7elXDoRbga8xdo_JUwrmeEmFEGNWCqTVxNtC8pl-Aurav0Yhck_paAk"
          alt="Mappa zona industriale Monsano con indicazione posizione Hotel 2000"
          fill
          className="object-cover grayscale opacity-80"
          sizes="100vw"
          loading="lazy"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white p-6 border-2 border-[#fbc02d] shadow-2xl flex flex-col items-center">
            <span className="material-symbols-outlined text-primary text-4xl mb-2" style={{ fontVariationSettings: "'FILL' 1" }}>hotel</span>
            <span className="font-bold text-black uppercase tracking-widest text-sm">Hotel 2000</span>
            <span className="text-xs text-zinc-500 mt-1">Monsano (AN)</span>
          </div>
        </div>
      </section>

      {/* Come raggiungerci */}
      <section className="max-w-container mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black mb-3">Come raggiungerci</h2>
          <p className="text-zinc-500">La nostra posizione strategica nel cuore industriale di Monsano</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-zinc-200 p-8 flex gap-6">
            <div className="flex-shrink-0">
              <span className="material-symbols-outlined text-primary text-4xl">directions_car</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-3">In Auto</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Percorrendo l&apos;autostrada <strong>A14</strong>, uscire al casello <strong>Ancona Nord</strong>.
                Seguire le indicazioni per la SS76 in direzione Jesi/Roma. Prendere l&apos;uscita <strong>Monsano</strong>{" "}
                e proseguire per Via del Commercio. L&apos;hotel è situato a pochi minuti dallo svincolo.
              </p>
            </div>
          </div>
          <div className="bg-white border border-zinc-200 p-8 flex gap-6">
            <div className="flex-shrink-0">
              <span className="material-symbols-outlined text-primary text-4xl">factory</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-3">Zone Industriali</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Siamo situati nel nucleo industriale di Monsano, a brevissima distanza dalle principali aziende
                della zona Jesi-Monsano. Posizione ideale per trasferte di lavoro e meeting aziendali
                nell&apos;area della Vallesina.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
