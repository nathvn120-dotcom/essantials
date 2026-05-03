import Link from "next/link";

const featured = [
  { year: "2025", label: "Collection 2025", accent: "#1a1a1a" },
  { year: "2024", label: "Collection 2024", accent: "#161616" },
  { year: "2023", label: "Collection 2023", accent: "#131313" },
  { year: "kids", label: "Kids Collection", accent: "#181818" },
];

export default function FeaturedCollections() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#c8b49a] text-[10px] tracking-[0.5em] mb-4 font-inter">
            ESSANTIALS
          </p>
          <h2 className="font-cormorant text-4xl md:text-5xl font-light tracking-[0.15em] text-[#f0ede8]">
            NOS COLLECTIONS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {featured.map((col) => (
            <Link
              key={col.year}
              href={`/collections/${col.year}`}
              className="group relative aspect-[4/3] overflow-hidden flex items-end p-8 md:p-10"
              style={{ backgroundColor: col.accent }}
            >
              {/* Decorative inner border */}
              <div className="absolute inset-[1px] border border-[#222] group-hover:border-[#c8b49a]/40 transition-colors duration-500" />

              {/* Bottom gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-[#0a0a0a]/10 to-transparent" />

              {/* Corner accent */}
              <div className="absolute top-6 right-6 w-8 h-px bg-[#c8b49a]/20 group-hover:w-16 group-hover:bg-[#c8b49a]/60 transition-all duration-500" />

              {/* Content */}
              <div className="relative z-10">
                <p className="text-[#c8b49a] text-[9px] tracking-[0.4em] mb-2 font-inter">
                  COLLECTION
                </p>
                <h3 className="font-cormorant text-3xl md:text-4xl font-light text-[#f0ede8] tracking-[0.08em] mb-3">
                  {col.label}
                </h3>
                <p className="text-[#555] text-[10px] tracking-[0.3em] group-hover:text-[#c8b49a] transition-colors duration-300 font-inter">
                  DÉCOUVRIR →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
