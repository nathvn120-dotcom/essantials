import { readFileSync } from "fs";
import path from "path";
import Link from "next/link";
import ProductCard from "./ProductCard";
import type { Product } from "@/types/product";

export default function LatestProducts() {
  let products: Product[] = [];
  try {
    const filePath = path.join(process.cwd(), "data/products.json");
    const data = readFileSync(filePath, "utf-8");
    products = JSON.parse(data);
  } catch {}

  const latest = [...products].slice(-6).reverse();

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-16">
          <div>
            <p className="text-[#c8b49a] text-[10px] tracking-[0.5em] mb-4 font-inter">
              NOUVEAUTÉS
            </p>
            <h2 className="font-cormorant text-4xl md:text-5xl font-light tracking-[0.15em] text-[#f0ede8]">
              DERNIERS PRODUITS
            </h2>
          </div>
          <Link
            href="/products"
            className="text-[10px] text-[#c8b49a] tracking-[0.3em] hover:text-[#f0ede8] transition-colors font-inter hidden md:block"
          >
            VOIR TOUT →
          </Link>
        </div>

        {latest.length === 0 ? (
          <div className="text-center py-28 border border-[#1a1a1a]">
            <p className="font-cormorant text-3xl text-[#222] tracking-widest">
              Aucun produit pour l&apos;instant
            </p>
            <p className="text-[#333] text-xs mt-3 font-inter tracking-widest">
              Revenez bientôt
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {latest.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        <div className="mt-10 text-center md:hidden">
          <Link
            href="/products"
            className="text-[10px] text-[#c8b49a] tracking-[0.3em] font-inter"
          >
            VOIR TOUT →
          </Link>
        </div>
      </div>
    </section>
  );
}
