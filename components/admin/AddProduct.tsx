"use client";

import { useState } from "react";

const CATEGORIES = [
  "s-shirt",
  "l-shirt",
  "shorts",
  "crewneck",
  "halfzip-fullzip",
  "hoodie",
  "sweatpants",
  "kids",
];
const COLLECTIONS = ["2025", "2024", "2023", "2022", "2021", "2020", "2019", "kids"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

interface AddProductProps {
  onAdded: () => void;
}

const emptyForm = {
  name: "",
  slug: "",
  price: "",
  category: "s-shirt",
  collection: "2025",
  description: "",
  coverImage: "",
  images: "",
  tags: "",
  sizes: [] as string[],
};

export default function AdminAddProduct({ onAdded }: AddProductProps) {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const inputClass =
    "w-full bg-[#0d0d0d] border border-[#1a1a1a] px-4 py-3 text-[#f0ede8] font-inter text-sm focus:border-[#c8b49a] outline-none placeholder-[#333] transition-colors";

  const labelClass = "block text-[9px] tracking-[0.4em] text-[#555] font-inter mb-2";

  const toggleSize = (size: string) => {
    setForm((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const autoSlug = (name: string) =>
    name.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/github/products");
      const products = await res.json();

      const slug = form.slug || autoSlug(form.name);
      const newProduct = {
        id: Date.now().toString(),
        slug,
        name: form.name,
        price: parseFloat(form.price),
        category: form.category,
        collection: form.collection,
        description: form.description,
        coverImage: form.coverImage,
        images: form.images
          ? form.images
              .split("\n")
              .map((s) => s.trim())
              .filter(Boolean)
          : [],
        sizes: form.sizes,
        tags: form.tags
          ? form.tags
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
          : [],
      };

      const updated = Array.isArray(products) ? [...products, newProduct] : [newProduct];
      await fetch("/api/github/products", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });

      setSuccess(true);
      setForm(emptyForm);
      setTimeout(() => {
        setSuccess(false);
        onAdded();
      }, 1800);
    } catch {
      alert("Erreur lors de l'ajout du produit");
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      {success && (
        <div className="p-4 border border-[#c8b49a]/30 text-[#c8b49a] text-xs font-inter tracking-widest">
          PRODUIT AJOUTÉ AVEC SUCCÈS
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>NOM *</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>SLUG (auto)</label>
          <input
            type="text"
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
            placeholder={form.name ? autoSlug(form.name) : "auto-généré"}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>PRIX (€) *</label>
          <input
            type="number"
            required
            min="0"
            step="0.01"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>CATÉGORIE *</label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className={inputClass}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>COLLECTION *</label>
        <select
          value={form.collection}
          onChange={(e) => setForm({ ...form, collection: e.target.value })}
          className={inputClass}
        >
          {COLLECTIONS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>DESCRIPTION</label>
        <textarea
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows={3}
          className={`${inputClass} resize-none`}
        />
      </div>

      <div>
        <label className={labelClass}>IMAGE PRINCIPALE (URL)</label>
        <input
          type="text"
          value={form.coverImage}
          onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>AUTRES IMAGES (1 URL PAR LIGNE)</label>
        <textarea
          value={form.images}
          onChange={(e) => setForm({ ...form, images: e.target.value })}
          rows={3}
          className={`${inputClass} resize-none`}
        />
      </div>

      <div>
        <label className={labelClass}>TAILLES</label>
        <div className="flex gap-2 flex-wrap">
          {SIZES.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => toggleSize(size)}
              className={`w-12 h-12 text-xs font-inter border transition-all duration-200 ${
                form.sizes.includes(size)
                  ? "bg-[#c8b49a] text-[#0a0a0a] border-[#c8b49a]"
                  : "border-[#222] text-[#555] hover:border-[#c8b49a] hover:text-[#c8b49a]"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className={labelClass}>TAGS (séparés par des virgules)</label>
        <input
          type="text"
          value={form.tags}
          onChange={(e) => setForm({ ...form, tags: e.target.value })}
          placeholder="streetwear, été, limited..."
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full border border-[#c8b49a] text-[#c8b49a] py-4 text-[10px] tracking-[0.4em] font-inter hover:bg-[#c8b49a] hover:text-[#0a0a0a] transition-all duration-300 disabled:opacity-40"
      >
        {loading ? "AJOUT EN COURS..." : "AJOUTER LE PRODUIT"}
      </button>
    </form>
  );
}
