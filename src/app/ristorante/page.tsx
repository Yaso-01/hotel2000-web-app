import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ristorante e Pizzeria | Hotel 2000 Monsano",
  description:
    "Cucina marchigiana tradizionale e pizzeria al Hotel 2000 di Monsano. Aperto a pranzo e cena, anche per esterni.",
  alternates: { canonical: "/ristorante" },
};

const gallery = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuALA6F9qexEZqfq1kkqG7o4REAsloUMZAeb0kuj6G68luCpErT-cpbWuGHsO2xclXdXHYMFiVkj80bCVTSRyhPsGKhHpzxKYvlU2lPTDL0butSrx8V1EYmRUhvAupP7Ar1yGLpy0EmZbEv0tY_PfRnROipVFksahsNN9UGeaTl4F52xp6W_Nz-_-dw1kkyafHafRjAiQc94Rsls64Gi9vfibPEqMSbwVoa-Iwbe0rdrpE5yZ-CXAEdXGIghWdjCMowFEO0ajCoyUvE",
    alt: "Tagliatelle ai funghi porcini – piatto tipico marchigiano del ristorante Hotel 2000",
    label: "Tagliatelle ai Funghi Porcini",
    colSpan: "col-span-2 row-span-2",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwbMnrxci51Tbnp9XIwSKY6e_M3iXRHBjLcUwyFoDVhV-tdRswfg0E67MiGFu2zOb__4pC9UsLdvh8F8oFFKaPhRVv1fANlS6J_ccwO48Y-0mlBjIqnlEpCMYlemjOMAAnKDM-Fjq7GW3j5IlfGv702Of2i9D2h2ZwfDOpk97GhNOIH56FL0jUq-YaiLVorLYWLUpomJweRdzOYXprX23W0K2WgDf74-bHQKD5F4YAavUP7249BRjHYRMxieq-nKDr0N6oTmQEDz8",
    alt: "Tagliere di salumi e formaggi tipici marchigiani",
    label: "Tagliere Monsano",
    colSpan: "",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjK9gpvcwGuZDV6ITmEusNkI91tMGr4GEgyR4Kl6v0y23NMlJCuMstK8SbZB3gshb1OzAmirIsj8PrevEspjuJydUr2Qc3-RWYIxODBm6aWkd0yNUW17meo6PIuD0venoJNb0jZ9q5nUPX_QWtB22n8IKduXS06CV8-NO7PUgG41Y2kF0inWiZjzxj2cVKMwMTm1S5THo1z5KfWn-hSzq7CZImSj6kPpSV_MH-QBkPi6TmBrBFUqtXkEfUQcH71SsBnD9KqxMQm58",
    alt: "Pizza Margherita DOC con mozzarella di bufala e basilico fresco",
    label: "Pizza Margherita DOC",
    colSpan: "",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCca_YYJVwTWKi-tcOY6M9MsxA1zRenty8a1OsuLd-llBtYoqkNDjeTuZpip-97XtVh85dWnBdWUDi9sGcPMnx_MhOAwS3ASiqqResCRqN0K6bWdVw6uJsVm_qB3O3geP5LsC0evqoDX035YoLB1Evu5Fj_v1ke-EpYeXtZCQCGxm7d8B_SLiitUwoZo8ANza31eaOhOoE4qagy3sP0y3lQT-sqq5uKDwC5xkl4snLxwH_bZoTpvD-QcZMsWDZRvo3DtFcxaUAOYsM",
    alt: "Tagliata di manzo al rosmarino con rucola e parmigiano",
    label: "Tagliata di Manzo al Rosmarino",
    colSpan: "col-span-2",
  },
];

export default function RistorantePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[640px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/45 z-10" />
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAscvQgWCzKKANOLygSWWzuQ7d-BlqseUTX3_yslLEQExrev0ksgGQZCtRJ93avdGFaCfKqrqulAsvyCpY1E8aYrOQaZCE2S4s7Z-MOSn4FdFES4YJfD4LHnTX2oYrvY8lXLLilYW_QAMt7OaCHwmc6h13QkfELFMU_89M_zirVNHFuaWU2sLQnKD--YOYlLesgGMeCoFKC3rulCXjl9lh6d22b-qmCoxvsV77w5slo3ahG_cVnrWux-35vXcKvvFv5NpIdYe0_xJk"
          alt="Interno del ristorante Hotel 2000 Monsano – tavoli apparecchiati con illuminazione calda"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="relative z-20 text-center px-6 max-w-[800px]">
          <h1 className="text-5xl font-black text-white mb-4 leading-tight tracking-tight">
            Il Ristorante dell&apos;Hotel 2000
          </h1>
          <p className="text-lg text-white/90 mb-10 leading-relaxed">
            Sapori autentici della tradizione marchigiana e pizzeria interna.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link
              href="#menu"
              className="bg-[#fbc02d] text-black px-8 py-3 font-bold text-sm uppercase tracking-wider hover:bg-[#f8bd2a] transition-colors"
            >
              Scopri il Menu
            </Link>
            <Link
              href="/contatti"
              className="bg-white text-black px-8 py-3 font-bold text-sm border border-white uppercase tracking-wider hover:bg-zinc-100 transition-colors"
            >
              Prenota Tavolo
            </Link>
          </div>
        </div>
      </section>

      {/* Cucina */}
      <section className="py-20 bg-[#f9f9f9]" id="menu">
        <div className="max-w-container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <span className="text-primary font-bold text-xs uppercase tracking-widest mb-4 block">
              Tradizione Marchigiana
            </span>
            <h2 className="text-3xl font-black mb-6 leading-tight">
              Eccellenza Culinaria nel Cuore di Monsano
            </h2>
            <p className="text-zinc-500 text-base leading-relaxed mb-5">
              Il nostro ristorante celebra i prodotti locali con piatti che raccontano la storia del territorio.
              Dalla pasta fresca fatta in casa alle carni selezionate, ogni ingrediente è scelto con cura per
              garantire freschezza e autenticità.
            </p>
            <p className="text-zinc-500 text-base leading-relaxed mb-8">
              Che si tratti di una cena di lavoro formale o di un pasto veloce ma gustoso durante il soggiorno,
              troverete un&apos;atmosfera accogliente e un servizio impeccabile.
            </p>
            <div className="flex flex-wrap gap-3">
              {["restaurant Ingredienti Locali", "event_seat Business Dinners", "family_restroom Atmosfera Familiare"].map((item) => {
                const [icon, ...rest] = item.split(" ");
                return (
                  <span key={icon} className="bg-zinc-100 px-3 py-1 text-xs font-semibold flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg">{icon}</span>
                    {rest.join(" ")}
                  </span>
                );
              })}
            </div>
          </div>
          <div className="order-1 md:order-2 relative h-[360px]">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvSOeYBC-uVSA1JSdj7ZJPAgVmYvCjosn9B5Qn_7g5Ay0PzAu8fCvDIAFBtvZ3-MnUVJOyfjItPzn-JUr-uDMPAsmu8kkTJJPz29dgBPgnKuEkRges4L5FGLb_obmXckGpJZQh_ekDDT_9ZFqjRrlN52XyAVTzYLYChdZQZmy3DEUhU3H0uww93EXWScNxQnMMIJ1dk2XiW4FGWLXgwwTsWHBQtxmiWP0XsbmPxf--ji5P72IDHbmtvk8q-TcqkQUO8QJMjkbBjl4"
              alt="Pasta tradizionale marchigiana con sugo di pomodoro e basilico fresco"
              fill
              className="object-cover border border-zinc-200"
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Pizzeria */}
      <section className="py-20 bg-white border-y border-zinc-100">
        <div className="max-w-container mx-auto px-6">
          <div className="flex flex-col md:flex-row bg-black text-white overflow-hidden">
            <div className="w-full md:w-1/2 relative min-h-[400px]">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKIh8WodT-GwBbjJIUZ_GRga4rzwYjDXmCat4RAi8VvL21bO-KikxYi2EAaxb_59AEpuQGePnN7YK3WtoNijoGG9HnQ_uVhwqBHmbpk4rFhx7H64c8sab6juc3yjnCB-GGt5xr6uzhSMMpjSAZI0HDG_vFtAC9xGPPMfap44tyxceyhm8TCLmccRcShKeHNtQNWJV2s0Z1RCN7PBYxiQlJZbhd6iOgHcSwOASiocfFFOgX4Q_cBDet7qex6lGzq74EobyNJXMkSK8"
                alt="Pizzaiolo che sforna pizza da forno a legna – Pizzeria Hotel 2000 Monsano"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
              />
            </div>
            <div className="w-full md:w-1/2 p-12 flex flex-col justify-center">
              <h2 className="text-3xl font-black text-[#fbc02d] mb-4 leading-tight">
                Pizzeria Aperta Fino a Tardi
              </h2>
              <p className="text-zinc-300 text-base leading-relaxed mb-8">
                Arrivo in hotel in tarda serata? Nessun problema. La nostra pizzeria interna sforna pizze calde
                e croccanti fino a tardi, ideali per chi desidera un pasto confortevole dopo un lungo viaggio.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  { icon: "schedule", text: "Aperto fino alle 23:30" },
                  { icon: "local_pizza", text: "Lievitazione naturale 48 ore" },
                  { icon: "shopping_bag", text: "Servizio d'asporto per gli ospiti" },
                ].map((item) => (
                  <li key={item.icon} className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#fbc02d]">{item.icon}</span>
                    <span className="font-semibold text-sm">{item.text}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contatti"
                className="inline-block self-start bg-[#fbc02d] text-black px-8 py-3 font-bold text-sm uppercase tracking-widest hover:bg-[#f8bd2a] transition-colors"
              >
                Prenota un Tavolo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20">
        <div className="max-w-container mx-auto px-6 text-center mb-12">
          <h2 className="text-3xl font-black mb-3">Dalla Nostra Cucina</h2>
          <p className="text-zinc-500 max-w-[600px] mx-auto text-sm leading-relaxed">
            Una selezione dei nostri piatti più amati, preparati giornalmente dal nostro Chef.
          </p>
        </div>
        <div className="max-w-container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-2 h-[500px]">
          {gallery.map((img) => (
            <div key={img.label} className={`relative group overflow-hidden ${img.colSpan}`}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 25vw"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-white font-bold text-sm">{img.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Orari */}
      <section className="bg-[#f3f3f4] py-20">
        <div className="max-w-container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Orari */}
            <div className="bg-white p-8 border border-zinc-200">
              <span className="material-symbols-outlined text-primary text-4xl mb-4 block">schedule</span>
              <h3 className="text-2xl font-bold mb-4">Orari di Apertura</h3>
              <div className="space-y-2 text-zinc-500 text-sm">
                <div className="flex justify-between"><span>Pranzo:</span><span>12:30 – 14:30</span></div>
                <div className="flex justify-between"><span>Cena:</span><span>19:30 – 22:30</span></div>
                <div className="flex justify-between"><span>Pizzeria:</span><span>19:30 – 23:30</span></div>
                <div className="pt-3 italic text-xs">Aperto tutti i giorni</div>
              </div>
            </div>
            {/* Take-Away */}
            <div className="bg-white p-8 border border-zinc-200">
              <span className="material-symbols-outlined text-primary text-4xl mb-4 block">takeout_dining</span>
              <h3 className="text-2xl font-bold mb-4">Servizio Take-Away</h3>
              <p className="text-zinc-500 text-sm leading-relaxed mb-4">
                Siete stanchi dopo una giornata di lavoro? Ordinate i vostri piatti preferiti o una pizza
                e gustateli comodamente nella vostra camera.
              </p>
              <p className="font-bold text-sm">Chiamate il numero interno: 201</p>
            </div>
            {/* Prenotazioni */}
            <div className="bg-white p-8 border border-zinc-200">
              <span className="material-symbols-outlined text-primary text-4xl mb-4 block">book_online</span>
              <h3 className="text-2xl font-bold mb-4">Prenotazioni</h3>
              <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                Consigliamo la prenotazione, specialmente durante il weekend o per gruppi aziendali.
              </p>
              <div className="space-y-3">
                <a href="tel:+390731000000" className="flex items-center gap-2 font-bold text-sm hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-xl">phone_in_talk</span> +39 0731 000000
                </a>
                <a href="mailto:ristorante@hotel2000.it" className="flex items-center gap-2 font-bold text-sm hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-xl">mail</span> ristorante@hotel2000.it
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-[800px] mx-auto px-6">
          <h2 className="text-4xl font-black mb-6">Pronti per un&apos;esperienza indimenticabile?</h2>
          <p className="text-zinc-500 text-lg mb-10 leading-relaxed">
            Prenotate oggi stesso il vostro tavolo e lasciatevi viziare dai sapori delle Marche.
          </p>
          <Link
            href="/contatti"
            className="inline-block bg-[#fbc02d] text-black px-16 py-5 font-bold text-lg uppercase tracking-widest hover:bg-[#f8bd2a] transition-colors"
          >
            Prenota un Tavolo
          </Link>
        </div>
      </section>
    </>
  );
}
