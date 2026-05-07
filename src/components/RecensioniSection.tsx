const recensioni = [
  {
    testo: "Ottima posizione per chi lavora in zona. Camere pulite e ristorante eccellente.",
    autore: "Marco G.",
    stelle: 5,
  },
  {
    testo: "Personale molto cordiale e disponibile. Prezzo onesto e servizi completi.",
    autore: "Laura S.",
    stelle: 5,
  },
  {
    testo: "La pizza è tra le migliori della zona. Comodo il parcheggio proprio davanti.",
    autore: "Roberto P.",
    stelle: 5,
  },
];

export default function RecensioniSection() {
  return (
    <section className="py-20 max-w-container mx-auto px-6">
      <h2 className="text-3xl font-black text-center mb-16">Dicono di noi</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {recensioni.map((r, i) => (
          <div key={i} className="bg-white border border-zinc-200 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex text-yellow-500 mb-3">
              {Array.from({ length: r.stelle }).map((_, j) => (
                <span key={j} className="material-symbols-outlined material-symbols-filled">
                  star
                </span>
              ))}
            </div>
            <p className="italic text-zinc-500 mb-4 leading-relaxed text-sm">&ldquo;{r.testo}&rdquo;</p>
            <div className="font-semibold text-sm">— {r.autore}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
