"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, User, Menu, X } from "lucide-react";

const categories = [
  { name: "S-Shirt", slug: "s-shirt" },
  { name: "L-Shirt", slug: "l-shirt" },
  { name: "Shorts", slug: "shorts" },
  { name: "Crewneck", slug: "crewneck" },
  { name: "HalfZip & FullZip", slug: "halfzip-fullzip" },
  { name: "Hoodie", slug: "hoodie" },
  { name: "Sweatpants", slug: "sweatpants" },
  { name: "Kids", slug: "kids" },
];

const collections = [
  { name: "2025", slug: "2025" },
  { name: "2024", slug: "2024" },
  { name: "2023", slug: "2023" },
  { name: "2022", slug: "2022" },
  { name: "2021", slug: "2021" },
  { name: "2020", slug: "2020" },
  { name: "2019", slug: "2019" },
  { name: "Kids Collection", slug: "kids" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [catalogueOpen, setCatalogueOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinkClass =
    "text-xs tracking-[0.25em] text-[#f0ede8] hover:text-[#c8b49a] transition-colors duration-200";

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || mobileOpen ? "bg-[#0a0a0a]" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="font-cormorant text-2xl font-light tracking-[0.35em] text-[#f0ede8] hover:text-[#c8b49a] transition-colors"
          >
            ESSANTIALS
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-10">
            <Link href="/" className={navLinkClass}>
              ACCUEIL
            </Link>

            {/* Catalogue dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCatalogueOpen(true)}
              onMouseLeave={() => setCatalogueOpen(false)}
            >
              <button className={`${navLinkClass} flex items-center gap-1`}>
                CATALOGUE <span className="text-[0.6rem]">▾</span>
              </button>
              <AnimatePresence>
                {catalogueOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 mt-3 w-52 bg-[#0d0d0d] border border-[#1a1a1a] py-2"
                  >
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/catalogue/${cat.slug}`}
                        className="block px-5 py-2.5 text-xs tracking-[0.2em] text-[#888] hover:text-[#c8b49a] hover:bg-[#111] transition-colors"
                      >
                        {cat.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Collections dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCollectionsOpen(true)}
              onMouseLeave={() => setCollectionsOpen(false)}
            >
              <button className={`${navLinkClass} flex items-center gap-1`}>
                COLLECTIONS <span className="text-[0.6rem]">▾</span>
              </button>
              <AnimatePresence>
                {collectionsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 mt-3 w-52 bg-[#0d0d0d] border border-[#1a1a1a] py-2"
                  >
                    {collections.map((col) => (
                      <Link
                        key={col.slug}
                        href={`/collections/${col.slug}`}
                        className="block px-5 py-2.5 text-xs tracking-[0.2em] text-[#888] hover:text-[#c8b49a] hover:bg-[#111] transition-colors"
                      >
                        {col.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/products" className={navLinkClass}>
              PRODUITS
            </Link>
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-5">
            <button className="text-[#f0ede8] hover:text-[#c8b49a] transition-colors hidden md:block">
              <Search size={16} />
            </button>
            <button className="text-[#f0ede8] hover:text-[#c8b49a] transition-colors hidden md:block">
              <User size={16} />
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-[#f0ede8] hover:text-[#c8b49a] transition-colors md:hidden"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#0a0a0a] border-t border-[#1a1a1a] overflow-hidden"
            >
              <div className="px-6 py-6 space-y-4">
                <Link href="/" onClick={() => setMobileOpen(false)} className="block text-xs tracking-[0.25em] text-[#f0ede8]">ACCUEIL</Link>
                <div>
                  <p className="text-xs tracking-[0.25em] text-[#c8b49a] mb-3">CATALOGUE</p>
                  <div className="pl-4 space-y-3">
                    {categories.map((cat) => (
                      <Link key={cat.slug} href={`/catalogue/${cat.slug}`} onClick={() => setMobileOpen(false)} className="block text-xs tracking-widest text-[#888] hover:text-[#f0ede8]">
                        {cat.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs tracking-[0.25em] text-[#c8b49a] mb-3">COLLECTIONS</p>
                  <div className="pl-4 space-y-3">
                    {collections.map((col) => (
                      <Link key={col.slug} href={`/collections/${col.slug}`} onClick={() => setMobileOpen(false)} className="block text-xs tracking-widest text-[#888] hover:text-[#f0ede8]">
                        {col.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <Link href="/products" onClick={() => setMobileOpen(false)} className="block text-xs tracking-[0.25em] text-[#f0ede8]">PRODUITS</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
