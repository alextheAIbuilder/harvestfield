"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const practices = [
  {
    icon: "🚫",
    title: "Zero Synthetic Inputs",
    description: "We have never used synthetic pesticides, herbicides, or chemical fertilizers in 47 years. Never will.",
    metric: "0",
    metricLabel: "Synthetic chemicals used",
    color: "bg-green-50 border-green-200",
  },
  {
    icon: "🌱",
    title: "Cover Cropping",
    description: "Every field rests with cover crops between harvests — building organic matter, preventing erosion, fixing nitrogen.",
    metric: "100%",
    metricLabel: "Fields cover-cropped annually",
    color: "bg-emerald-50 border-emerald-200",
  },
  {
    icon: "💧",
    title: "Water Conservation",
    description: "Our drip irrigation system uses 60% less water than conventional overhead irrigation, fed by rainwater catchment ponds.",
    metric: "60%",
    metricLabel: "Less water than conventional",
    color: "bg-blue-50 border-blue-200",
  },
  {
    icon: "♻️",
    title: "Zero Waste Composting",
    description: "All farm waste, food scraps, and packaging is composted on-site and returned to the soil. Nothing leaves as trash.",
    metric: "12 tons",
    metricLabel: "Compost generated yearly",
    color: "bg-orange-50 border-orange-200",
  },
  {
    icon: "☀️",
    title: "Solar Powered",
    description: "Our farm buildings and cold storage run on 100% solar energy via our 148-panel installation installed in 2019.",
    metric: "100%",
    metricLabel: "Renewable electricity",
    color: "bg-yellow-50 border-yellow-200",
  },
  {
    icon: "🌍",
    title: "Biodiversity First",
    description: "We maintain 40+ native plant species in our hedgerows, supporting pollinators, birds, and beneficial insects.",
    metric: "40+",
    metricLabel: "Native species maintained",
    color: "bg-purple-50 border-purple-200",
  },
];

export default function Sustainability() {
  return (
    <section id="sustainability" className="section-pad bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with image */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-green-100 text-green-800 text-sm font-bold mb-6 tracking-wide uppercase">
              Sustainability
            </span>
            <h2
              className="text-3xl md:text-5xl font-black text-amber-900 mb-5 leading-tight"
              style={{ fontFamily: "var(--font-merriweather)" }}
            >
              Farming for the{" "}
              <span className="text-green-700">Next Generation</span>
            </h2>
            <p className="text-amber-700 leading-relaxed mb-6 text-lg">
              Organic certification is the floor, not the ceiling. We practice regenerative
              agriculture that actively rebuilds soil health, sequesters carbon, and
              restores ecosystem biodiversity.
            </p>
            <p className="text-amber-600 leading-relaxed mb-8">
              When you join our CSA, you&apos;re not just buying vegetables. You&apos;re
              funding a farm that&apos;s working to leave the land healthier than we found it.
            </p>
            <div className="flex gap-4">
              <div className="text-center">
                <div className="text-3xl font-black text-green-700" style={{ fontFamily: "var(--font-merriweather)" }}>−4.8</div>
                <div className="text-xs text-amber-600 font-medium">Tons CO₂/acre/yr</div>
                <div className="text-xs text-amber-500">sequestered</div>
              </div>
              <div className="w-px bg-amber-200" />
              <div className="text-center">
                <div className="text-3xl font-black text-green-700" style={{ fontFamily: "var(--font-merriweather)" }}>A+</div>
                <div className="text-xs text-amber-600 font-medium">Organic certification</div>
                <div className="text-xs text-amber-500">USDA rated</div>
              </div>
              <div className="w-px bg-amber-200" />
              <div className="text-center">
                <div className="text-3xl font-black text-green-700" style={{ fontFamily: "var(--font-merriweather)" }}>28yrs</div>
                <div className="text-xs text-amber-600 font-medium">Certified organic</div>
                <div className="text-xs text-amber-500">since 1994</div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-80 rounded-3xl overflow-hidden shadow-2xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=700&q=80"
              alt="Sustainable farming practices"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* Practices Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {practices.map((practice, i) => (
            <motion.div
              key={practice.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className={`rounded-2xl border-2 p-6 ${practice.color} transition-shadow hover:shadow-lg`}
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-3xl">{practice.icon}</span>
                <div className="text-right">
                  <div className="text-lg font-black text-amber-900" style={{ fontFamily: "var(--font-merriweather)" }}>
                    {practice.metric}
                  </div>
                  <div className="text-xs text-amber-600">{practice.metricLabel}</div>
                </div>
              </div>
              <h3 className="font-bold text-amber-900 text-lg mb-2" style={{ fontFamily: "var(--font-merriweather)" }}>
                {practice.title}
              </h3>
              <p className="text-amber-700 text-sm leading-relaxed">{practice.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
