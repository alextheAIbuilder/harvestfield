"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "CSA Program", href: "#csa" },
  { label: "Seasonal", href: "#seasonal" },
  { label: "Our Farm", href: "#story" },
  { label: "Markets", href: "#markets" },
  { label: "Gallery", href: "#gallery" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-amber-900/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5">
            <span className="text-2xl">🌾</span>
            <div>
              <span className="font-black text-lg text-white" style={{ fontFamily: "var(--font-merriweather)" }}>
                HarvestField
              </span>
              <div className="text-yellow-300 text-xs font-medium -mt-0.5">Organic Farms</div>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href}
                className="text-sm font-medium text-white/80 hover:text-yellow-300 transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a href="#tour"
              className="text-sm font-semibold px-4 py-2 rounded-full border-2 border-yellow-300 text-yellow-300 hover:bg-yellow-300 hover:text-amber-900 transition-all">
              Farm Tour
            </a>
            <a href="#signup"
              className="text-sm font-semibold px-5 py-2 rounded-full bg-green-700 text-white hover:bg-green-600 transition-all shadow-md">
              Join CSA →
            </a>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 text-white">
            <div className="w-6 h-0.5 bg-current mb-1.5" />
            <div className="w-6 h-0.5 bg-current mb-1.5" />
            <div className="w-6 h-0.5 bg-current" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-amber-900 border-t border-amber-800">
            <div className="px-4 py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a key={link.label} href={link.href} onClick={() => setMobileOpen(false)}
                  className="text-white/80 font-medium py-2 border-b border-amber-800 hover:text-yellow-300">
                  {link.label}
                </a>
              ))}
              <a href="#signup" onClick={() => setMobileOpen(false)}
                className="mt-2 text-center font-semibold px-5 py-3 rounded-full bg-green-700 text-white hover:bg-green-600">
                Join CSA →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
