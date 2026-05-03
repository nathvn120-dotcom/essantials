import { readFileSync } from "fs";
import path from "path";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/types/product";

const categoryNames: Record<string, string> = {
  "s-shirt": "S-Shirt",
  "l-shirt": "L-Shirt",
  "shorts": "Shorts",
  "crewneck": "Crewneck",
  "halfzip-fullzip": "HalfZip & FullZip",
  "hoodie": "Hoodie",
  "sweatpants": "Sweatpants",
  "kids": "Kids",
};

const allSlugs = Object.keys(categoryNames);

export async function generateStaticParams() {
  return allSlugs.map((category) => ({ category }));
}

export default function CataloguePage({
  params,
}: {
  params: { category: string };
}) {
  let products: Product[] = [];
  try {
    const filePath = path.join(process.cwd(), "data/products.json");
    const data = readFileSync(filePath, "utf-8");
    const all: Product[] = JSON.parse(data);
    products = all.filter((p) => p.category === params.category);
  } catch {}

  const categoryName = categoryNames[params.category] ?? params.category;

  return (
    <div className="min-h-screen pt-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="py-16 border-b border-[#1a1a1a] mb-12">
          <p className="text-[#c8b49a] text-[10px] tracking-[0.5em] mb-4 font-inter">
            CATALOGUE
          </p>
          <h1 className="font-cormorant text-5xl md:text-7xl font-light tracking-[0.08em] text-[#f0ede8]">
            {categoryName}
          </h1>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2 mb-14">
          {allSlugs.map((slug) => (
            <Link
              key={slug}
              href={`/catalogue/${slug}`}
              className={`px-4 py-2 text-[10px] tracking-[0.25em] font-inter transition-all duration-200 ${
                slug === params.category
                  ? "bg-[#c8b49a] text-[#0a0a0a]"
                  : "border border-[#1a1a1a] text-[#555] hover:border-[#c8b49a]/40 hover:text-[#c8b49a]"
              }`}
            >
              {categoryNames[slug]}
            </Link>
          ))}
        </div>

        {/* Grid */}
        {products.length === 0 ? (
          <div className="text-center py-32 border border-[#1a1a1a]">
            <p className="font-cormorant text-3xl text-[#222] tracking-widest">
              Aucun produit dans cette catégorie
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
