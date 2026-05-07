import Image from "next/image";

export default function MappaSection() {
  return (
    <section className="py-20 bg-white border-y border-zinc-100">
      <div className="max-w-container mx-auto px-6">
        <h2 className="text-3xl font-black mb-10">Dove siamo</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Mappa iframe Google Maps */}
          <div className="h-[380px] overflow-hidden border border-zinc-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2927.085!2d13.287!3d43.557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132d6c8e4e4e4e4e%3A0x1234!2sMonsano%2C%20AN!5e0!3m2!1sit!2sit!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mappa Hotel 2000 Monsano"
            />
          </div>
          <div className="space-y-6">
            <div className="flex items-start gap-6">
              <span className="material-symbols-outlined text-yellow-500 text-3xl flex-shrink-0">pin_drop</span>
              <div>
                <h3 className="font-bold text-lg mb-1">Indirizzo</h3>
                <p className="text-zinc-500">Via del Commercio, Monsano (AN)</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <span className="material-symbols-outlined text-yellow-500 text-3xl flex-shrink-0">directions_car</span>
              <div>
                <h3 className="font-bold text-lg mb-1">Come raggiungerci</h3>
                <p className="text-zinc-500">
                  A soli 5 minuti dall&apos;uscita autostradale Ancona Nord (A14) e vicinissimo alla zona industriale di Jesi.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <span className="material-symbols-outlined text-yellow-500 text-3xl flex-shrink-0">call</span>
              <div>
                <h3 className="font-bold text-lg mb-1">Contatti</h3>
                <a href="tel:+390731000000" className="text-zinc-500 hover:text-yellow-600 transition-colors">
                  +39 0731 000000
                </a>
              </div>
            </div>
            <div className="p-6 bg-zinc-50 border border-zinc-200">
              <p className="font-semibold text-sm">
                Facile da raggiungere, ideale come punto d&apos;appoggio logistico.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
