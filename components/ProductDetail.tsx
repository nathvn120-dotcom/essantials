"use client";

import { useState } from "react";
import Image from "next/image";
import OrderModal from "./OrderModal";

interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  images: string[];
  coverImage: string;
  category: string;
  collection: string;
  description: string;
  sizes: string[];
  tags: string[];
}

export default function ProductDetail({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  const allImages =
    product.images?.length > 0
      ? product.images
      : product.coverImage
      ? [product.coverImage]
      : [];

  const collectionLabel =
    product.collection === "kids"
      ? "Kids Collection"
      : `Collection ${product.collection}`;

  return (
    <div className="min-h-screen pt-24 px-6">
      <div className="max-w-7xl mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {/* Gallery */}
          <div className="space-y-3">
            <div className="relative aspect-[3/4] bg-[#0a0a0a] overflow-hidden">
              {allImages[currentImage] ? (
                <Image
                  src={allImages[currentImage]}
                  alt={product.name}
                  fill
                  className="object-contain"
                  priority
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-cormorant text-[#222] text-8xl select-none">E</span>
                </div>
              )}
            </div>
            {allImages.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {allImages.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImage(i)}
                    className={`relative aspect-square bg-[#0a0a0a] overflow-hidden border-2 transition-colors ${
                      i === currentImage
                        ? "border-[#c8b49a]"
                        : "border-transparent hover:border-[#333]"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} ${i + 1}`}
                      fill
                      className="object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col pt-2">
            <p className="text-[#c8b49a] text-[9px] tracking-[0.4em] mb-4 font-inter uppercase">
              {product.category} — {collectionLabel}
            </p>
            <h1 className="font-cormorant text-4xl md:text-5xl font-light tracking-[0.05em] mb-4 leading-tight text-[#f0ede8]">
              {product.name}
            </h1>
            <p className="font-cormorant text-2xl text-[#c8b49a] mb-8">
              {product.price} €
            </p>

            <div className="w-12 h-px bg-[#1a1a1a] mb-8" />

            {product.description && (
              <p className="text-[#666] text-sm leading-relaxed mb-10 font-inter">
                {product.description}
              </p>
            )}

            {/* Sizes */}
            {product.sizes?.length > 0 && (
              <div className="mb-10">
                <p className="text-[9px] tracking-[0.4em] text-[#555] mb-4 font-inter">
                  TAILLE
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 text-xs font-inter border transition-all duration-200 ${
                        selectedSize === size
                          ? "bg-[#c8b49a] text-[#0a0a0a] border-[#c8b49a]"
                          : "border-[#222] text-[#888] hover:border-[#c8b49a] hover:text-[#c8b49a]"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                <p className="text-[#555] text-[11px] leading-relaxed mt-4 font-inter">
                  📏 Voir le guide des tailles dans les images du produit.<br />
                  Les tailles et mesures affichées sur le guide sont les seules disponibles.
                </p>
              </div>
            )}

            {/* Minimum order notice */}
            <div className="border border-[#1a1a1a] p-4 mb-6">
              <p className="text-[#c8b49a] text-[9px] tracking-[0.3em] font-inter mb-2">
                POLITIQUE DE COMMANDE
              </p>
              <p className="text-[#555] text-[11px] leading-relaxed font-inter">
                Commande minimum : 1 ensemble complet (haut + bas) ou 2 articles minimum.
                Contactez-nous sur Snapchat : <span className="text-[#f0ede8]">n2k.xi</span>
              </p>
            </div>

            {/* CTA */}
            <button
              onClick={() => setModalOpen(true)}
              className="border border-[#c8b49a] text-[#c8b49a] py-4 text-[10px] tracking-[0.4em] font-inter hover:bg-[#c8b49a] hover:text-[#0a0a0a] transition-all duration-300"
            >
              COMMANDER
            </button>

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div className="flex flex-wrap gap-3 mt-8">
                {product.tags.map((tag) => (
                  <span key={tag} className="text-[9px] text-[#333] font-inter tracking-[0.2em]">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <OrderModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        productName={product.name}
      />
    </div>
  );
}
