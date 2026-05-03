import { readFileSync } from "fs";
import path from "path";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/types/product";

export default function ProductsPage() {
  let products: Product[] = [];
  try {
    const filePath = path.join(process.cwd(), "data/products.json");
    const data = readFileSync(filePath, "utf-8");
    products = JSON.parse(data);
  } catch {}

  return (
    <div className="min-h-screen pt-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="py-16 border-b border-[#1a1a1a] mb-12">
          <p className="text-[#c8b49a] text-[10px] tracking-[0.5em] mb-4 font-inter">
            ESSANTIALS
          </p>
          <h1 className="font-cormorant text-5xl md:text-7xl font-light tracking-[0.08em] text-[#f0ede8]">
            TOUS LES PRODUITS
          </h1>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-32 border border-[#1a1a1a]">
            <p className="font-cormorant text-3xl text-[#222] tracking-widest">
              Aucun produit disponible
            </p>
            <p className="text-[#333] text-xs mt-3 font-inter tracking-widest">
              Revenez bientôt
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
