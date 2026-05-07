import Image from "next/image";
import Link from "next/link";

export default function RistoranteSection() {
  return (
    <section className="py-20 max-w-container mx-auto px-6">
      <div className="flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-1">
          <div className="relative w-full h-[400px]">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWePIEz_0Oj7PRBXvR5ftHiy2zkCRuUI6LF2ja2HhsG9NWl6AuXykuE3-GrbAoe-UcDOqDmP1X0obj0kuTG-Ke1bPBTaDKkKl8lrB4UD3He7uwmKPoDOb36hZj_4SG-20RYPqiUorJLSbB0orK6L2Zq0OBIDt792EAPFe68bAKd2F7qEpTVCZlzhZExiStSqPSZMb6KeOtmSL4nhMBy9zPe-Adn6MID8edOYCJnMbgnU-In7FDk0bq-ci6WqYyCyBEe1KhAIKQvZQ"
              alt="Pasta marchigiana e pizza del ristorante Hotel 2000 Monsano"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
            />
          </div>
        </div>
        <div className="flex-1 space-y-6">
          <h2 className="text-3xl font-black">Il nostro Ristorante</h2>
          <p className="text-zinc-500 text-lg leading-relaxed">
            Scopri i sapori autentici della nostra terra. Proponiamo piatti tipici della cucina marchigiana e un&apos;ampia scelta di pizze cotte a puntino. Il locale è aperto fino a tardi per accoglierti dopo una lunga giornata di lavoro o di viaggio.
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="bg-zinc-100 text-zinc-700 px-3 py-1 rounded-full text-xs font-semibold">
              Cucina Marchigiana
            </span>
            <span className="bg-zinc-100 text-zinc-700 px-3 py-1 rounded-full text-xs font-semibold">
              Pizza
            </span>
            <span className="bg-zinc-100 text-zinc-700 px-3 py-1 rounded-full text-xs font-semibold">
              Aperto fino a tardi
            </span>
          </div>
          <Link
            href="/ristorante"
            className="inline-block bg-[#fbc02d] text-black font-bold px-6 py-3 hover:bg-[#f8bd2a] transition-colors text-sm"
          >
            Scopri il ristorante
          </Link>
        </div>
      </div>
    </section>
  );
}
