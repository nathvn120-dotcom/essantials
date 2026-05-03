"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const slides = [
  {
    id: 1,
    title: "NOUVELLE\nCOLLECTION",
    subtitle: "2025",
    bg: "#0e0e0e",
  },
  {
    id: 2,
    title: "ESSANTIALS",
    subtitle: "STREETWEAR ÉLÉGANT",
    bg: "#0c0c0c",
  },
  {
    id: 3,
    title: "COLLECTION\nKIDS",
    subtitle: "POUR LES PLUS PETITS",
    bg: "#101010",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
          className="absolute inset-0 flex items-center justify-center"
          style={{ backgroundColor: slides[current].bg }}
        >
          {/* Subtle grain overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
            }}
          />

          {/* Bottom gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a]" />

          {/* Thin horizontal accent line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 w-px h-16 bg-[#c8b49a]/20"
            style={{ transformOrigin: "top" }}
          />

          {/* Content */}
          <div className="relative z-10 text-center px-6">
            <motion.p
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-[#c8b49a] text-[10px] tracking-[0.5em] mb-6 font-inter"
            >
              {slides[current].subtitle}
            </motion.p>
            <motion.h1
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="font-cormorant text-6xl md:text-8xl lg:text-9xl font-light text-[#f0ede8] tracking-[0.08em] mb-10 leading-tight whitespace-pre-line"
            >
              {slides[current].title}
            </motion.h1>
            <motion.div
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <Link
                href="/catalogue/s-shirt"
                className="inline-block border border-[#c8b49a] text-[#c8b49a] px-12 py-3.5 text-[10px] tracking-[0.4em] hover:bg-[#c8b49a] hover:text-[#0a0a0a] transition-all duration-400 font-inter"
              >
                DÉCOUVRIR
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slide indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-px transition-all duration-500 ${
              i === current ? "w-16 bg-[#c8b49a]" : "w-8 bg-[#333]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
