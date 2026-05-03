"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: string;
  collection: string;
}

export default function AdminProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/github/products")
      .then((r) => r.json())
      .then((data) => {
        setProducts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Supprimer ce produit ?")) return;
    setDeleting(id);
    const updated = products.filter((p) => p.id !== id);
    try {
      await fetch("/api/github/products", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      setProducts(updated);
    } catch {
      alert("Erreur lors de la suppression");
    }
    setDeleting(null);
  };

  if (loading) {
    return (
      <div className="py-16 text-center">
        <p className="text-[#444] text-xs tracking-widest font-inter">CHARGEMENT...</p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="py-16 text-center border border-[#1a1a1a]">
        <p className="font-cormorant text-2xl text-[#333] tracking-widest">
          Aucun produit
        </p>
        <p className="text-[#333] text-xs mt-2 font-inter tracking-widest">
          Ajoutez votre premier produit via l&apos;onglet AJOUT
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <p className="text-[#444] text-[10px] tracking-[0.3em] font-inter mb-6">
        {products.length} PRODUIT{products.length > 1 ? "S" : ""}
      </p>
      {products.map((product) => (
        <div
          key={product.id}
          className="flex items-center justify-between p-4 bg-[#0d0d0d] border border-[#1a1a1a] hover:border-[#222] transition-colors"
        >
          <div className="flex-1 min-w-0 mr-6">
            <p className="font-inter text-sm text-[#f0ede8] truncate">
              {product.name}
            </p>
            <p className="font-inter text-[10px] text-[#444] mt-1 tracking-wider">
              {product.category} — {product.collection === "kids" ? "Kids Collection" : `Col. ${product.collection}`} —{" "}
              <span className="text-[#c8b49a]">{product.price} €</span>
            </p>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <Link
              href={`/products/${product.slug}`}
              target="_blank"
              className="text-[10px] text-[#444] hover:text-[#c8b49a] font-inter tracking-widest transition-colors"
            >
              VOIR
            </Link>
            <button
              onClick={() => handleDelete(product.id)}
              disabled={deleting === product.id}
              className="text-[10px] text-red-900 hover:text-red-500 font-inter tracking-widest transition-colors disabled:opacity-40"
            >
              {deleting === product.id ? "..." : "SUPPR."}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
