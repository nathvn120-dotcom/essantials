"use client";

import { useState, useEffect } from "react";

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface CategoriesData {
  categories: Category[];
  collections: string[];
}

const emptyNewCat = { id: "", name: "", slug: "" };

export default function AdminCategories() {
  const [data, setData] = useState<CategoriesData | null>(null);
  const [loading, setLoading] = useState(true);
  const [newCat, setNewCat] = useState(emptyNewCat);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/github/categories")
      .then((r) => r.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const save = async (updated: CategoriesData) => {
    setSaving(true);
    try {
      await fetch("/api/github/categories", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      setData(updated);
    } catch {
      alert("Erreur lors de la sauvegarde");
    }
    setSaving(false);
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data) return;
    const updated = {
      ...data,
      categories: [...data.categories, newCat],
    };
    await save(updated);
    setNewCat(emptyNewCat);
  };

  const handleDeleteCategory = async (id: string) => {
    if (!data || !confirm("Supprimer cette catégorie ?")) return;
    const updated = {
      ...data,
      categories: data.categories.filter((c) => c.id !== id),
    };
    await save(updated);
  };

  const inputClass =
    "bg-[#0d0d0d] border border-[#1a1a1a] px-3 py-2.5 text-[#f0ede8] font-inter text-sm focus:border-[#c8b49a] outline-none transition-colors";

  if (loading) {
    return (
      <div className="py-16 text-center">
        <p className="text-[#444] text-xs tracking-widest font-inter">CHARGEMENT...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <p className="text-[#555] font-inter text-sm">
        Impossible de charger les catégories. Vérifiez vos variables d&apos;environnement GitHub.
      </p>
    );
  }

  return (
    <div className="max-w-2xl space-y-12">
      {/* Categories */}
      <div>
        <p className="text-[9px] tracking-[0.4em] text-[#c8b49a] font-inter mb-6">
          CATÉGORIES ({data.categories.length})
        </p>
        <div className="space-y-2 mb-8">
          {data.categories.map((cat) => (
            <div
              key={cat.id}
              className="flex items-center justify-between p-3.5 bg-[#0d0d0d] border border-[#1a1a1a]"
            >
              <div className="flex items-center gap-4">
                <span className="font-inter text-sm text-[#f0ede8]">{cat.name}</span>
                <span className="font-inter text-[10px] text-[#333] tracking-wider">
                  /{cat.slug}
                </span>
              </div>
              <button
                onClick={() => handleDeleteCategory(cat.id)}
                disabled={saving}
                className="text-[10px] text-red-900 hover:text-red-500 font-inter tracking-widest transition-colors disabled:opacity-40"
              >
                SUPPR.
              </button>
            </div>
          ))}
        </div>

        {/* Add category */}
        <p className="text-[9px] tracking-[0.4em] text-[#555] font-inter mb-4">
          AJOUTER UNE CATÉGORIE
        </p>
        <form onSubmit={handleAddCategory} className="space-y-3">
          <div className="grid grid-cols-3 gap-3">
            <input
              type="text"
              placeholder="id"
              required
              value={newCat.id}
              onChange={(e) => setNewCat({ ...newCat, id: e.target.value })}
              className={inputClass}
            />
            <input
              type="text"
              placeholder="Nom"
              required
              value={newCat.name}
              onChange={(e) => setNewCat({ ...newCat, name: e.target.value })}
              className={inputClass}
            />
            <input
              type="text"
              placeholder="slug"
              required
              value={newCat.slug}
              onChange={(e) => setNewCat({ ...newCat, slug: e.target.value })}
              className={inputClass}
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="border border-[#c8b49a] text-[#c8b49a] px-6 py-2.5 text-[10px] tracking-[0.3em] font-inter hover:bg-[#c8b49a] hover:text-[#0a0a0a] transition-all disabled:opacity-40"
          >
            AJOUTER
          </button>
        </form>
      </div>

      {/* Collections info */}
      <div>
        <p className="text-[9px] tracking-[0.4em] text-[#c8b49a] font-inter mb-4">
          COLLECTIONS
        </p>
        <div className="flex flex-wrap gap-2">
          {data.collections.map((col) => (
            <span
              key={col}
              className="px-3 py-1.5 border border-[#1a1a1a] text-[10px] text-[#555] font-inter tracking-wider"
            >
              {col}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
