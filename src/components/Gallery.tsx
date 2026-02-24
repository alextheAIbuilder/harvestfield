"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const photos = [
  { src: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80", caption: "Morning harvest basket", tall: true },
  { src: "https://images.unsplash.com/photo-1500651230702-0e2d8a49d4e1?w=600&q=80", caption: "Golden hour over the fields", tall: false },
  { src: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&q=80", caption: "Rainbow chard in the field", tall: false },
  { src: "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=600&q=80", caption: "Farmer tending the rows", tall: true },
  { src: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=600&q=80", caption: "Fresh herb garden", tall: false },
  { src: "https://images.unsplash.com/photo-1518843875459-f738682238a6?w=600&q=80", caption: "Seasonal vegetable collection", tall: false },
  { src: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=600&q=80", caption: "Saturday market stand", tall: true },
  { src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=600&q=80", caption: "The old barn at sunrise", tall: false },
  { src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&q=80", caption: "Composting in action", tall: false },
];

export default function Gallery() {
  const [selected, setSelected] = useState<typeof photos[0] | null>(null);

  return (
    <section id="gallery" className="section-pad bg-amber-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-yellow-400/20 border border-yellow-400/30 text-yellow-300 text-sm font-bold mb-4 tracking-wide uppercase">
            Farm Life
          </span>
          <h2
            className="text-3xl md:text-5xl font-black text-white mb-5"
            style={{ fontFamily: "var(--font-merriweather)" }}
          >
            A Season in <span className="text-yellow-400">Pictures</span>
          </h2>
          <p className="text-amber-300 max-w-xl mx-auto">
            Life on the farm is beautiful. Here&apos;s a glimpse into the seasons, the harvests,
            and the people who make it all possible.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              onClick={() => setSelected(photo)}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl cursor-pointer"
            >
              <div className={`relative ${photo.tall ? "h-72" : "h-48"} overflow-hidden`}>
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 flex items-end p-4"
                >
                  <span className="text-white text-sm font-semibold bg-black/50 px-3 py-1.5 rounded-full">
                    {photo.caption}
                  </span>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-3xl w-full rounded-3xl overflow-hidden shadow-2xl"
              >
                <div className="relative h-[60vh]">
                  <Image src={selected.src} alt={selected.caption} fill className="object-cover" />
                </div>
                <div className="bg-amber-900 px-6 py-4 flex items-center justify-between">
                  <span className="text-amber-200 font-medium">{selected.caption}</span>
                  <button onClick={() => setSelected(null)} className="text-amber-400 hover:text-white">✕</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <p className="text-amber-300 mb-4">Follow along on Instagram @HarvestFieldFarms</p>
          <a href="#" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-yellow-400 text-amber-900 font-bold hover:bg-yellow-300 transition-colors">
            📸 Follow Our Story
          </a>
        </motion.div>
      </div>
    </section>
  );
}
