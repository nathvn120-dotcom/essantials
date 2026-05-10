import Link from "next/link";
import Image from "next/image";

interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  coverImage: string;
  category: string;
  collection: string;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] bg-[#0a0a0a] overflow-hidden mb-4">
        {product.coverImage ? (
          <Image
            src={product.coverImage}
            alt={product.name}
            fill
            className="object-contain group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-cormorant text-[#222] text-6xl select-none">E</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div>
        <h3 className="text-[11px] text-[#f0ede8] tracking-[0.2em] group-hover:text-[#c8b49a] transition-colors duration-200 font-inter truncate">
          {product.name}
        </h3>
        <p className="font-cormorant text-lg text-[#c8b49a] mt-1">
          {product.price} €
        </p>
      </div>
    </Link>
  );
}
