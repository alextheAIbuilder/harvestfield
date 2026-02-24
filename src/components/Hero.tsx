"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const badges = [
  { icon: "🌿", text: "USDA Certified Organic" },
  { icon: "🐝", text: "Bee-Friendly Farm" },
  { icon: "♻️", text: "Zero Waste Operation" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1500651230702-0e2d8a49d4e1?w=1600&q=85"
          alt="Beautiful farm landscape at golden hour"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-amber-950/80 via-amber-900/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-amber-950/60 via-transparent to-transparent" />
      </div>

      {/* Floating produce */}
      <motion.div
        animate={{ y: [-10, 10, -10], rotate: [-2, 2, -2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-12 top-1/4 hidden lg:block z-10"
      >
        <div className="w-44 h-44 rounded-full overflow-hidden border-4 border-yellow-400/50 shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&q=80"
            alt="Fresh vegetables"
            width={176}
            height={176}
            className="object-cover w-full h-full"
          />
        </div>
      </motion.div>
      <motion.div
        animate={{ y: [10, -10, 10] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-56 bottom-1/3 hidden xl:block z-10"
      >
        <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-green-400/40 shadow-xl">
          <Image
            src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=300&q=80"
            alt="Organic vegetables"
            width={112}
            height={112}
            className="object-cover w-full h-full"
          />
        </div>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-2xl">
          {/* Badges */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap gap-2 mb-6"
          >
            {badges.map((b) => (
              <span key={b.text} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold">
                <span>{b.icon}</span> {b.text}
              </span>
            ))}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6"
            style={{ fontFamily: "var(--font-merriweather)" }}
          >
            Farm Fresh,{" "}
            <span className="text-yellow-400">Honestly Grown,</span>{" "}
            <span className="text-green-400">Delivered Weekly</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-lg text-white/85 leading-relaxed mb-8"
          >
            Join our Community Supported Agriculture program and receive a weekly box of
            certified organic produce, harvested fresh from our family farm in the heart of
            the Willamette Valley.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <a
              href="#signup"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-green-700 text-white font-bold text-lg hover:bg-green-600 transition-all shadow-xl"
            >
              Join Our CSA
              <span className="text-xl">🌾</span>
            </a>
            <a
              href="#seasonal"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-yellow-400/20 backdrop-blur-sm border-2 border-yellow-400/50 text-yellow-200 font-bold text-lg hover:bg-yellow-400/30 transition-all"
            >
              What&apos;s in Season?
              <span>🗓️</span>
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-3 gap-4"
          >
            {[
              { value: "47", unit: "years", label: "Family Farming" },
              { value: "340", unit: "acres", label: "Organic Land" },
              { value: "600+", unit: "families", label: "CSA Members" },
            ].map((s) => (
              <div key={s.label} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 text-center">
                <div className="text-2xl font-black text-yellow-400" style={{ fontFamily: "var(--font-merriweather)" }}>
                  {s.value}
                </div>
                <div className="text-xs text-yellow-200 font-medium">{s.unit}</div>
                <div className="text-xs text-white/70">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
