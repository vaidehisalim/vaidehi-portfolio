"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative w-full border-t border-white/5 bg-[#050816] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Logo or name */}
        <span className="font-display font-bold text-sm tracking-widest text-zinc-500 uppercase">
          Vaidehi Salim
        </span>

        {/* Made with love */}
        <span className="text-xs sm:text-sm text-zinc-500 font-mono">
          Made with ❤️ by <span className="text-zinc-300">Vaidehi Salim</span>
        </span>

        {/* Copyright */}
        <span className="text-xs text-zinc-600 font-mono">
          © 2026 All Rights Reserved.
        </span>

      </div>

      {/* Floating Scroll-To-Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-[990] p-3 rounded-full border border-white/10 bg-[#050816]/80 text-white backdrop-blur-md shadow-lg hover:bg-white/10 hover:border-cyan-500/30 transition-all active:scale-90"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
