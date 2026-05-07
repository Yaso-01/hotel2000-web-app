import Link from "next/link";

export default function CtaSection() {
  return (
    <section className="bg-[#fbc02d] py-20">
      <div className="max-w-container mx-auto px-6 flex flex-col items-center text-center">
        <h2 className="text-4xl md:text-5xl font-black text-black mb-6 leading-tight">
          Prenota direttamente dal sito e risparmia
        </h2>
        <p className="text-black text-lg mb-10 opacity-80 max-w-xl">
          Garantiamo la miglior tariffa disponibile prenotando direttamente online.
        </p>
        <Link
          href="/contatti"
          className="bg-black text-white px-16 py-5 text-xl font-bold hover:bg-zinc-800 transition-colors uppercase tracking-wide rounded-sm"
        >
          Prenota ora
        </Link>
      </div>
    </section>
  );
}
