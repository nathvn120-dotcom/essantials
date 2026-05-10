const steps = [
  {
    n: "01",
    title: "Choisissez vos articles",
    body: "Sélectionnez minimum 2 articles — ou un ensemble complet haut + bas. Parcourez le catalogue et notez les références.",
  },
  {
    n: "02",
    title: "Notez les références",
    body: "Relevez le nom exact du produit, le coloris et la taille souhaitée pour chaque article.",
  },
  {
    n: "03",
    title: "Contactez-nous sur Snapchat",
    body: "Envoyez-nous vos articles choisis directement sur Snapchat : n2k.xi. Précisez les références, coloris et tailles.",
  },
  {
    n: "04",
    title: "Confirmation & prix total",
    body: "On vous confirme la disponibilité et le prix total dans les plus brefs délais.",
  },
];

export default function HowToOrder() {
  return (
    <section className="py-24 px-6 border-t border-[#1a1a1a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#c8b49a] text-[10px] tracking-[0.5em] mb-4 font-inter">
            ESSANTIALS
          </p>
          <h2 className="font-cormorant text-4xl md:text-5xl font-light tracking-[0.15em] text-[#f0ede8]">
            COMMENT COMMANDER ?
          </h2>
          <p className="text-[#555] text-sm mt-5 font-inter tracking-widest">
            Commande minimum : 1 ensemble (haut + bas) ou 2 articles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s) => (
            <div
              key={s.n}
              className="relative border border-[#1a1a1a] p-8 group hover:border-[#c8b49a]/30 transition-colors duration-300"
            >
              <span className="font-cormorant text-5xl font-light text-[#1d1d1d] group-hover:text-[#252525] transition-colors select-none leading-none block mb-6">
                {s.n}
              </span>
              <h3 className="font-inter text-[10px] tracking-[0.3em] text-[#f0ede8] mb-3 uppercase">
                {s.title}
              </h3>
              <p className="font-inter text-sm text-[#555] leading-relaxed">
                {s.body}
              </p>
              {s.n === "03" && (
                <p className="font-inter text-[10px] tracking-[0.2em] text-[#c8b49a] mt-4">
                  Snapchat : n2k.xi →
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
