"use client";

import { useState } from "react";
import AdminProductList from "@/components/admin/ProductList";
import AdminAddProduct from "@/components/admin/AddProduct";
import AdminCategories from "@/components/admin/Categories";

const PASSWORD = "essantials2025";

type Tab = "products" | "add" | "categories";

const tabs: { key: Tab; label: string }[] = [
  { key: "products", label: "PRODUITS" },
  { key: "add", label: "AJOUT" },
  { key: "categories", label: "CATÉGORIES" },
];

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState<Tab>("products");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === PASSWORD) {
      setAuthenticated(true);
      setError("");
    } else {
      setError("Mot de passe incorrect");
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <p className="text-[#c8b49a] text-[10px] tracking-[0.5em] mb-4 font-inter text-center">
            ESSANTIALS
          </p>
          <h1 className="font-cormorant text-4xl font-light text-center mb-10 tracking-[0.2em] text-[#f0ede8]">
            ADMINISTRATION
          </h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mot de passe"
              className="w-full bg-[#111111] border border-[#1a1a1a] px-4 py-3 text-[#f0ede8] font-inter text-sm focus:border-[#c8b49a] outline-none placeholder-[#333] transition-colors"
            />
            {error && (
              <p className="text-red-500/80 text-xs font-inter tracking-wider">
                {error}
              </p>
            )}
            <button
              type="submit"
              className="w-full border border-[#c8b49a] text-[#c8b49a] py-3.5 text-[10px] tracking-[0.4em] font-inter hover:bg-[#c8b49a] hover:text-[#0a0a0a] transition-all duration-300"
            >
              CONNEXION
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 px-6 pb-24">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <p className="text-[#c8b49a] text-[10px] tracking-[0.5em] mb-3 font-inter">
            BACK OFFICE
          </p>
          <h1 className="font-cormorant text-4xl font-light tracking-[0.15em] text-[#f0ede8]">
            ADMINISTRATION
          </h1>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#1a1a1a] mb-10">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-6 py-3.5 text-[10px] tracking-[0.3em] font-inter transition-colors ${
                tab === t.key
                  ? "border-b border-[#c8b49a] text-[#c8b49a]"
                  : "text-[#444] hover:text-[#888]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "products" && <AdminProductList />}
        {tab === "add" && <AdminAddProduct onAdded={() => setTab("products")} />}
        {tab === "categories" && <AdminCategories />}
      </div>
    </div>
  );
}
