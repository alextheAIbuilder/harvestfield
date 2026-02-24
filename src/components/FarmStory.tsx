"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const milestones = [
  { year: "1978", event: "Harold & Dorothy Jensen begin farming 40 acres in the Willamette Valley" },
  { year: "1994", event: "Second generation joins — farm earns USDA Organic Certification" },
  { year: "2008", event: "CSA program launches with just 12 founding families" },
  { year: "2016", event: "Farm expands to 340 acres; farmers market program begins" },
  { year: "2023", event: "600+ CSA members; third generation brings regenerative practices" },
];

export default function FarmStory() {
  return (
    <section id="story" className="section-pad bg-amber-900 text-white relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full" style={{
          backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.1) 20px, rgba(255,255,255,0.1) 21px)"
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-yellow-400/20 border border-yellow-400/30 text-yellow-300 text-sm font-bold mb-6 tracking-wide uppercase">
              Our Story
            </span>
            <h2
              className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight"
              style={{ fontFamily: "var(--font-merriweather)" }}
            >
              Three Generations of{" "}
              <span className="text-yellow-400">Growing</span> with Love
            </h2>
            <p className="text-amber-200 leading-relaxed mb-6 text-lg">
              What started as Harold Jensen&apos;s 40-acre dream in 1978 has grown into a thriving
              organic farm and community institution. We&apos;ve never used synthetic pesticides.
              Never will.
            </p>
            <p className="text-amber-200 leading-relaxed mb-8">
              Our philosophy is simple: healthy soil grows healthy food, which grows healthy
              people. Every decision we make — from cover cropping to our water management
              system — is guided by this belief. We farm for the next generation, not just the
              next harvest.
            </p>

            {/* Milestones */}
            <div className="space-y-4">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 items-start"
                >
                  <div className="flex-shrink-0 w-14 text-right">
                    <span className="text-yellow-400 font-black text-sm" style={{ fontFamily: "var(--font-merriweather)" }}>
                      {m.year}
                    </span>
                  </div>
                  <div className="w-px bg-yellow-400/30 flex-shrink-0 mt-1 mx-2" style={{ minHeight: "100%" }} />
                  <p className="text-amber-200 text-sm leading-relaxed">{m.event}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl mb-4">
              <Image
                src="https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=800&q=80"
                alt="Farmer tending crops in field"
                fill
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-36 rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400&q=80"
                  alt="Farm barn"
                  width={300}
                  height={144}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="h-36 rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&q=80"
                  alt="Organic vegetables in field"
                  width={300}
                  height={144}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>

            {/* Award badge */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", delay: 0.5 }}
              className="absolute -top-4 -right-4 bg-yellow-400 rounded-2xl shadow-2xl p-4 text-center"
            >
              <div className="text-4xl font-black text-amber-900" style={{ fontFamily: "var(--font-merriweather)" }}>47</div>
              <div className="text-xs font-bold text-amber-800">Years<br />Farming</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
