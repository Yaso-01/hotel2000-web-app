import Image from "next/image";
import Link from "next/link";

const camere = [
  {
    slug: "singola",
    titolo: "Camera Singola",
    descrizione: "Ideale per chi viaggia per lavoro, dotata di scrivania e connessione rapida.",
    src: "/images/singola.png",
    alt: "Camera singola moderna con scrivania e letto singolo – Hotel 2000 Monsano",
  },
  {
    slug: "doppia",
    titolo: "Camera Doppia",
    descrizione: "Due letti separati, perfetta per colleghi o amici in viaggio.",
    src: "/images/doppia.png",
    alt: "Camera doppia con due letti separati e biancheria bianca – Hotel 2000 Monsano",
  },
  {
    slug: "matrimoniale",
    titolo: "Camera Matrimoniale",
    descrizione: "Ampia e confortevole, dotata di tutti i comfort per un riposo rigenerante.",
    src: "/images/matrimoniale.png",
    alt: "Camera matrimoniale spaziosa con letto king size – Hotel 2000 Monsano",
  },
];

export default function CamereSection() {
  return (
    <section className="py-20 bg-zinc-50">
      <div className="max-w-container mx-auto px-6">
        <h2 className="text-3xl font-black mb-10 border-l-4 border-[#fbc02d] pl-4 uppercase">
          Le nostre camere
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {camere.map((c) => (
            <div key={c.slug} className="bg-white border border-zinc-200 overflow-hidden flex flex-col group rounded-sm shadow-sm">
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={c.src}
                  alt={c.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-2xl font-bold mb-2">{c.titolo}</h3>
                <p className="text-zinc-500 mb-6 flex-1 text-sm leading-relaxed">{c.descrizione}</p>
                <Link
                  href="/camere"
                  className="block w-full border border-black py-2 text-center font-semibold text-sm hover:bg-black hover:text-white transition-all rounded-sm"
                >
                  Scopri di più
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
