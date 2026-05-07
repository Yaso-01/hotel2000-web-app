const servizi = [
  { icon: "wifi", label: "Wi-Fi gratuito" },
  { icon: "local_parking", label: "Parcheggio gratuito" },
  { icon: "restaurant", label: "Ristorante e pizzeria" },
  { icon: "ac_unit", label: "Camere climatizzate" },
  { icon: "location_on", label: "Posizione strategica" },
];

export default function ServiziSection() {
  return (
    <section className="py-20 max-w-container mx-auto px-6">
      <h2 className="text-3xl font-black mb-10 border-l-4 border-[#fbc02d] pl-4 uppercase">
        I nostri servizi
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        {servizi.map((s) => (
          <div
            key={s.icon}
            className="flex flex-col items-center text-center p-6 bg-white border border-zinc-100 hover:border-yellow-300 transition-colors"
          >
            <span className="material-symbols-outlined text-yellow-500 mb-3 text-5xl">
              {s.icon}
            </span>
            <span className="font-semibold text-sm">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
