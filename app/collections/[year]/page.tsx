import { readFileSync } from "fs";
import path from "path";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/types/product";

const allYears = ["2025", "2024", "2023", "2022", "2021", "2020", "2019", "kids"];

export async function generateStaticParams() {
  return allYears.map((year) => ({ year }));
}

export default function CollectionPage({
  params,
}: {
  params: { year: string };
}) {
  let products: Product[] = [];
  try {
    const filePath = path.join(process.cwd(), "data/products.json");
    const data = readFileSync(filePath, "utf-8");
    const all: Product[] = JSON.parse(data);
    products = all.filter((p) => p.collection === params.year);
  } catch {}

  const label =
    params.year === "kids" ? "Kids Collection" : `Collection ${params.year}`;

  return (
    <div className="min-h-screen pt-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="py-16 border-b border-[#1a1a1a] mb-12">
          <p className="text-[#c8b49a] text-[10px] tracking-[0.5em] mb-4 font-inter">
            COLLECTIONS
          </p>
          <h1 className="font-cormorant text-5xl md:text-7xl font-light tracking-[0.08em] text-[#f0ede8]">
            {label}
          </h1>
        </div>

        {/* Year pills */}
        <div className="flex flex-wrap gap-2 mb-14">
          {allYears.map((year) => (
            <Link
              key={year}
              href={`/collections/${year}`}
              className={`px-4 py-2 text-[10px] tracking-[0.25em] font-inter transition-all duration-200 ${
                year === params.year
                  ? "bg-[#c8b49a] text-[#0a0a0a]"
                  : "border border-[#1a1a1a] text-[#555] hover:border-[#c8b49a]/40 hover:text-[#c8b49a]"
              }`}
            >
              {year === "kids" ? "Kids" : year}
            </Link>
          ))}
        </div>

        {/* Grid */}
        {products.length === 0 ? (
          <div className="text-center py-32 border border-[#1a1a1a]">
            <p className="font-cormorant text-3xl text-[#222] tracking-widest">
              Aucun produit dans cette collection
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
