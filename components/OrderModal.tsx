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

            <p className="text-[#666] text-sm leading-relaxed mb-8 font-inter">
              Pour commander ce produit, contactez-nous directement sur Instagram ou Snapchat avec le nom du produit et votre taille souhaitée.
            </p>

            <div className="space-y-2">
              <a
                href="https://instagram.com/essantials"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 border border-[#1a1a1a] hover:border-[#c8b49a]/50 transition-colors group"
              >
                <span className="font-inter text-sm text-[#f0ede8] group-hover:text-[#c8b49a] transition-colors">
                  Instagram: @essantials
                </span>
                <span className="text-[#c8b49a] text-sm">→</span>
              </a>
              <div className="flex items-center justify-between p-4 border border-[#1a1a1a]">
                <span className="font-inter text-sm text-[#f0ede8]">
                  Snapchat: @essantials
                </span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
