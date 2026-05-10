"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
}

export default function OrderModal({ isOpen, onClose, productName }: OrderModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/85 z-50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.25 }}
            className="fixed left-4 right-4 top-1/2 -translate-y-1/2 z-50 max-w-md mx-auto bg-[#0d0d0d] border border-[#1a1a1a] p-8 md:p-10"
          >
            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-[#444] hover:text-[#f0ede8] transition-colors"
            >
              <X size={18} />
            </button>

            <p className="text-[#c8b49a] text-[9px] tracking-[0.4em] mb-3 font-inter">
              COMMANDER
            </p>
            <h2 className="font-cormorant text-2xl font-light mb-6 text-[#f0ede8] leading-tight">
              {productName}
            </h2>

            {/* Minimum order policy */}
            <div className="border border-[#c8b49a]/20 bg-[#c8b49a]/5 p-4 mb-6">
              <p className="text-[#c8b49a] text-[9px] tracking-[0.3em] font-inter mb-2">
                COMMANDE MINIMUM
              </p>
              <p className="text-[#888] text-[11px] leading-relaxed font-inter">
                Pour passer commande, vous devez sélectionner{" "}
                <span className="text-[#f0ede8]">minimum 2 articles</span>{" "}
                (exemple : 1 hoodie + 1 sweatpants).
              </p>
            </div>

            {/* Steps */}
            <div className="space-y-3 mb-6">
              {[
                "Choisissez minimum 2 articles dans le catalogue",
                "Notez les références, coloris et tailles",
                "Envoyez-nous vos articles sur Snapchat",
                "On confirme disponibilité et prix total",
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="font-cormorant text-[#c8b49a] text-sm leading-none mt-0.5 shrink-0">
                    0{i + 1}
                  </span>
                  <p className="font-inter text-[11px] text-[#666] leading-relaxed">{step}</p>
                </div>
              ))}
            </div>

            {/* Contact */}
            <div className="flex items-center justify-between p-4 border border-[#1a1a1a] hover:border-[#c8b49a]/50 transition-colors">
              <span className="font-inter text-sm text-[#f0ede8]">
                Snapchat : <span className="text-[#c8b49a]">n2k.xi</span>
              </span>
              <span className="text-[#c8b49a] text-sm">→</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
