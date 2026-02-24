"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

type ProduceItem = { name: string; emoji: string; category: "greens" | "roots" | "fruit" | "herbs" | "specialty" };

const produce: Record<number, ProduceItem[]> = {
  0: [
    { name: "Kale", emoji: "🥬", category: "greens" },
    { name: "Collard Greens", emoji: "🥬", category: "greens" },
    { name: "Turnips", emoji: "🟣", category: "roots" },
    { name: "Sweet Potatoes", emoji: "🍠", category: "roots" },
    { name: "Cabbage", emoji: "🥗", category: "greens" },
    { name: "Leeks", emoji: "🧅", category: "specialty" },
    { name: "Rosemary", emoji: "🌿", category: "herbs" },
    { name: "Parsnips", emoji: "🥕", category: "roots" },
  ],
  1: [
    { name: "Kale", emoji: "🥬", category: "greens" },
    { name: "Brussels Sprouts", emoji: "🟢", category: "greens" },
    { name: "Beets", emoji: "🟣", category: "roots" },
    { name: "Leeks", emoji: "🧅", category: "specialty" },
    { name: "Cabbage", emoji: "🥗", category: "greens" },
    { name: "Thyme", emoji: "🌿", category: "herbs" },
    { name: "Carrots", emoji: "🥕", category: "roots" },
  ],
  2: [
    { name: "Spinach", emoji: "🥬", category: "greens" },
    { name: "Arugula", emoji: "🥬", category: "greens" },
    { name: "Radishes", emoji: "🔴", category: "roots" },
    { name: "Asparagus", emoji: "🥦", category: "specialty" },
    { name: "Peas", emoji: "🟢", category: "greens" },
    { name: "Mint", emoji: "🌿", category: "herbs" },
    { name: "Chives", emoji: "🌱", category: "herbs" },
  ],
  3: [
    { name: "Strawberries", emoji: "🍓", category: "fruit" },
    { name: "Asparagus", emoji: "🥦", category: "specialty" },
    { name: "Lettuce Mix", emoji: "🥬", category: "greens" },
    { name: "Peas", emoji: "🟢", category: "greens" },
    { name: "Radishes", emoji: "🔴", category: "roots" },
    { name: "Cilantro", emoji: "🌿", category: "herbs" },
    { name: "Rhubarb", emoji: "🟥", category: "fruit" },
    { name: "Turnips", emoji: "🟣", category: "roots" },
  ],
  4: [
    { name: "Strawberries", emoji: "🍓", category: "fruit" },
    { name: "Snap Peas", emoji: "🟢", category: "greens" },
    { name: "Chard", emoji: "🥬", category: "greens" },
    { name: "Fennel", emoji: "🌿", category: "specialty" },
    { name: "Zucchini", emoji: "🥒", category: "specialty" },
    { name: "Basil", emoji: "🌿", category: "herbs" },
    { name: "Kohlrabi", emoji: "🟢", category: "roots" },
    { name: "Broccoli", emoji: "🥦", category: "greens" },
  ],
  5: [
    { name: "Tomatoes", emoji: "🍅", category: "fruit" },
    { name: "Zucchini", emoji: "🥒", category: "specialty" },
    { name: "Cucumbers", emoji: "🥒", category: "specialty" },
    { name: "Blueberries", emoji: "🫐", category: "fruit" },
    { name: "Basil", emoji: "🌿", category: "herbs" },
    { name: "Peppers", emoji: "🫑", category: "specialty" },
    { name: "Green Beans", emoji: "🫘", category: "greens" },
    { name: "Chard", emoji: "🥬", category: "greens" },
  ],
  6: [
    { name: "Tomatoes", emoji: "🍅", category: "fruit" },
    { name: "Corn", emoji: "🌽", category: "specialty" },
    { name: "Peaches", emoji: "🍑", category: "fruit" },
    { name: "Peppers", emoji: "🫑", category: "specialty" },
    { name: "Eggplant", emoji: "🍆", category: "specialty" },
    { name: "Basil", emoji: "🌿", category: "herbs" },
    { name: "Green Beans", emoji: "🫘", category: "greens" },
    { name: "Blackberries", emoji: "🫐", category: "fruit" },
  ],
  7: [
    { name: "Tomatoes", emoji: "🍅", category: "fruit" },
    { name: "Corn", emoji: "🌽", category: "specialty" },
    { name: "Watermelon", emoji: "🍉", category: "fruit" },
    { name: "Peppers", emoji: "🫑", category: "specialty" },
    { name: "Eggplant", emoji: "🍆", category: "specialty" },
    { name: "Dill", emoji: "🌿", category: "herbs" },
    { name: "Okra", emoji: "🫛", category: "specialty" },
    { name: "Squash", emoji: "🎃", category: "specialty" },
  ],
  8: [
    { name: "Apples", emoji: "🍎", category: "fruit" },
    { name: "Winter Squash", emoji: "🎃", category: "specialty" },
    { name: "Sweet Potatoes", emoji: "🍠", category: "roots" },
    { name: "Peppers", emoji: "🫑", category: "specialty" },
    { name: "Kale", emoji: "🥬", category: "greens" },
    { name: "Sage", emoji: "🌿", category: "herbs" },
    { name: "Pears", emoji: "🍐", category: "fruit" },
    { name: "Beets", emoji: "🟣", category: "roots" },
  ],
  9: [
    { name: "Pumpkins", emoji: "🎃", category: "specialty" },
    { name: "Apples", emoji: "🍎", category: "fruit" },
    { name: "Sweet Potatoes", emoji: "🍠", category: "roots" },
    { name: "Brussels Sprouts", emoji: "🟢", category: "greens" },
    { name: "Kale", emoji: "🥬", category: "greens" },
    { name: "Turnips", emoji: "🟣", category: "roots" },
    { name: "Parsnips", emoji: "🥕", category: "roots" },
    { name: "Rosemary", emoji: "🌿", category: "herbs" },
  ],
  10: [
    { name: "Kale", emoji: "🥬", category: "greens" },
    { name: "Sweet Potatoes", emoji: "🍠", category: "roots" },
    { name: "Cabbage", emoji: "🥗", category: "greens" },
    { name: "Leeks", emoji: "🧅", category: "specialty" },
    { name: "Beets", emoji: "🟣", category: "roots" },
    { name: "Thyme", emoji: "🌿", category: "herbs" },
    { name: "Carrots", emoji: "🥕", category: "roots" },
  ],
  11: [
    { name: "Kale", emoji: "🥬", category: "greens" },
    { name: "Collard Greens", emoji: "🥬", category: "greens" },
    { name: "Sweet Potatoes", emoji: "🍠", category: "roots" },
    { name: "Turnips", emoji: "🟣", category: "roots" },
    { name: "Leeks", emoji: "🧅", category: "specialty" },
    { name: "Rosemary", emoji: "🌿", category: "herbs" },
    { name: "Parsnips", emoji: "🥕", category: "roots" },
  ],
};

const categoryColors: Record<string, string> = {
  greens: "bg-green-100 border-green-300 text-green-800",
  roots: "bg-orange-100 border-orange-300 text-orange-800",
  fruit: "bg-red-100 border-red-300 text-red-800",
  herbs: "bg-emerald-100 border-emerald-300 text-emerald-800",
  specialty: "bg-yellow-100 border-yellow-300 text-yellow-800",
};

export default function SeasonalCalendar() {
  const now = new Date();
  const [activeMonth, setActiveMonth] = useState(now.getMonth());

  return (
    <section id="seasonal" className="section-pad bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-yellow-100 text-amber-800 text-sm font-bold mb-4 tracking-wide uppercase">
            Seasonal Calendar
          </span>
          <h2
            className="text-3xl md:text-5xl font-black text-amber-900 mb-5"
            style={{ fontFamily: "var(--font-merriweather)" }}
          >
            What&apos;s Growing <span className="text-green-700">Right Now</span>
          </h2>
          <p className="text-lg text-amber-700 max-w-2xl mx-auto">
            We grow with the seasons. Explore what&apos;s fresh on our farm each month — no
            cold storage, no out-of-season imports.
          </p>
        </motion.div>

        {/* Month Selector */}
        <div className="flex gap-1.5 overflow-x-auto pb-3 mb-8 scrollbar-hide">
          {months.map((m, idx) => (
            <button
              key={m}
              onClick={() => setActiveMonth(idx)}
              className={`flex-shrink-0 px-4 py-2.5 rounded-xl font-bold text-sm transition-all ${
                activeMonth === idx
                  ? "bg-amber-900 text-yellow-300 shadow-lg"
                  : "bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200"
              }`}
            >
              {m}
              {idx === now.getMonth() && (
                <span className="block text-xs mt-0.5 opacity-70">Now</span>
              )}
            </button>
          ))}
        </div>

        {/* Produce Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMonth}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-bold text-xl text-amber-900" style={{ fontFamily: "var(--font-merriweather)" }}>
                {months[activeMonth]} Harvest — {produce[activeMonth].length} varieties available
              </h3>
              <div className="flex flex-wrap gap-2">
                {(["greens", "roots", "fruit", "herbs", "specialty"] as const).map((cat) => (
                  produce[activeMonth].some((p) => p.category === cat) && (
                    <span key={cat} className={`text-xs font-semibold px-2 py-1 rounded-full border ${categoryColors[cat]}`}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </span>
                  )
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {produce[activeMonth].map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.04 }}
                  className={`rounded-2xl border-2 p-4 flex items-center gap-3 cursor-default ${categoryColors[item.category]}`}
                >
                  <span className="text-3xl">{item.emoji}</span>
                  <div>
                    <div className="font-bold text-sm">{item.name}</div>
                    <div className="text-xs opacity-70 capitalize">{item.category}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 text-center p-8 bg-amber-50 rounded-3xl border border-amber-200"
        >
          <p className="text-amber-800 font-medium mb-4">
            🌱 We email our CSA members each week with what&apos;s in their box + recipe inspiration.
          </p>
          <a
            href="#signup"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-green-700 text-white font-bold hover:bg-green-600 transition-all shadow-md"
          >
            Join the CSA & Eat the Season
          </a>
        </motion.div>
      </div>
    </section>
  );
}
