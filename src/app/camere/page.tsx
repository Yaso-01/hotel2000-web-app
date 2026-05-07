import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Camere | Hotel 2000 Monsano",
  description:
    "Scopri le nostre camere singole, doppie e matrimoniali. Climatizzate, confortevoli e a prezzi accessibili. Hotel 2000 Monsano.",
  alternates: { canonical: "/camere" },
};

const camere = [
  {
    titolo: "Camera Singola",
    descrizione:
      "L'essenziale per il business traveler: scrivania dedicata, Wi-Fi ad alta velocità e un letto accogliente per ricaricare le energie.",
    src: "/images/singola.png",
    alt: "Camera singola Hotel 2000 Monsano – scrivania e letto singolo confortevole",
    amenita: [
      { icon: "wifi", label: "Wi-Fi" },
      { icon: "ac_unit", label: "Clima" },
      { icon: "tv", label: "TV" },
      { icon: "desk", label: "Scrivania" },
    ],
    featured: false,
  },
  {
    titolo: "Camera Doppia",
    descrizione:
      "Spaziosa e funzionale, con due letti separati. La soluzione ideale per colleghi in trasferta o amici che viaggiano insieme.",
    src: "/images/doppia.png",
    alt: "Camera doppia Hotel 2000 Monsano – due letti singoli con biancheria bianca",
    amenita: [
      { icon: "wifi", label: "Wi-Fi" },
      { icon: "ac_unit", label: "Clima" },
      { icon: "shower", label: "Bagno Privato" },
    ],
    featured: false,
  },
  {
    titolo: "Camera Matrimoniale",
    descrizione:
      "Il massimo del relax con un ampio letto matrimoniale. Perfetta per coppie o per chi desidera uno spazio superiore per il proprio riposo.",
    src: "/images/matrimoniale.png",
    alt: "Camera matrimoniale Hotel 2000 Monsano – letto king size con illuminazione calda",
    amenita: [
      { icon: "wifi", label: "Wi-Fi" },
      { icon: "ac_unit", label: "Clima" },
      { icon: "tv", label: "TV 4K" },
      { icon: "bed", label: "King Size" },
    ],
    featured: true,
  },
];

const serviziInclusi = [
  {
    icon: "local_parking",
    titolo: "Parcheggio Gratuito",
    desc: "Ampio parcheggio privato adiacente alla struttura per la massima comodità.",
  },
  {
    icon: "coffee",
    titolo: "Colazione Inclusa",
    desc: "Inizia la giornata con il nostro ricco buffet dolce e salato con prodotti locali.",
  },
  {
    icon: "support_agent",
    titolo: "Reception H24",
    desc: "Il nostro staff è sempre a tua disposizione per ogni esigenza o check-in tardivo.",
  },
];

export default function CamerePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[520px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/matrimoniale.png"
            alt="Camere Hotel 2000 Monsano – interno moderno con letto e illuminazione calda"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/45" />
        </div>
        <div className="relative z-10 max-w-container mx-auto px-6 w-full">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl font-black mb-6 leading-tight tracking-tight">
              Le Nostre Camere
            </h1>
            <p className="text-lg leading-relaxed opacity-90">
              Scopri il perfetto equilibrio tra comfort e praticità. Che tu sia a Monsano per affari o per piacere,
              le nostre sistemazioni sono progettate per garantirti il massimo riposo in un ambiente moderno e funzionale.
            </p>
          </div>
        </div>
      </section>

      {/* Room Cards */}
      <section className="max-w-container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {camere.map((c) => (
            <div key={c.titolo} className="bg-white border border-zinc-200 flex flex-col group rounded-sm shadow-sm overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={c.src}
                  alt={c.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-2xl font-bold mb-3">{c.titolo}</h2>
                <p className="text-zinc-500 text-sm leading-relaxed mb-4 flex-grow">
                  {c.descrizione}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {c.amenita.map((a) => (
                    <span
                      key={a.label}
                      className="bg-zinc-100 px-3 py-1 rounded-sm text-xs font-semibold flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-base">{a.icon}</span>
                      {a.label}
                    </span>
                  ))}
                </div>
                <Link
                  href="/contatti"
                  className={`block w-full py-3 text-center font-bold text-sm transition-colors rounded-sm ${
                    c.featured
                      ? "bg-[#fbc02d] text-black hover:bg-[#f8bd2a]"
                      : "bg-zinc-900 text-white hover:bg-zinc-700"
                  }`}
                >
                  Verifica disponibilità
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Servizi Inclusi */}
      <section className="bg-zinc-100 py-20">
        <div className="max-w-container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black mb-4">Servizi Sempre Inclusi</h2>
            <div className="w-20 h-1 bg-[#fbc02d] mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {serviziInclusi.map((s) => (
              <div key={s.titolo} className="flex flex-col items-center text-center p-8">
                <div className="w-16 h-16 bg-white flex items-center justify-center mb-6 border border-zinc-200">
                  <span className="material-symbols-outlined text-yellow-500 text-4xl">{s.icon}</span>
                </div>
                <h3 className="font-bold text-lg mb-2">{s.titolo}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
