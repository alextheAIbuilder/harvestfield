"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const markets = [
  {
    name: "Portland Saturday Market",
    day: "Every Saturday",
    time: "8:00 AM – 1:00 PM",
    location: "SW Naito Pkwy & SW Ankeny St, Portland",
    description: "Our flagship market! Full range of seasonal produce, value-added goods, and free recipe cards.",
    highlight: "🏆 Featured Vendor 2024",
    img: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=600&q=80",
  },
  {
    name: "Lake Oswego Farmers Market",
    day: "Every Sunday",
    time: "9:00 AM – 2:00 PM",
    location: "Millennium Plaza Park, Lake Oswego",
    description: "Sundays at the park. Organic produce, farm eggs, fresh herbs, and our seasonal flower bouquets.",
    highlight: "🌸 Flowers available",
    img: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80",
  },
  {
    name: "Cedar Mill Community Market",
    day: "Every Wednesday",
    time: "3:00 PM – 7:00 PM",
    location: "Cedar Mill Park, Beaverton",
    description: "Midweek freshness. A smaller but beloved market with our most loyal local community.",
    highlight: "🌙 Evening market vibes",
    img: "https://images.unsplash.com/photo-1518843875459-f738682238a6?w=600&q=80",
  },
];

export default function FarmersMarket() {
  return (
    <section id="markets" className="section-pad bg-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-green-100 text-green-800 text-sm font-bold mb-4 tracking-wide uppercase">
            Find Us
          </span>
          <h2
            className="text-3xl md:text-5xl font-black text-amber-900 mb-5"
            style={{ fontFamily: "var(--font-merriweather)" }}
          >
            Visit Us at the{" "}
            <span className="text-green-700">Farmers Market</span>
          </h2>
          <p className="text-lg text-amber-700 max-w-2xl mx-auto">
            We&apos;re at three local markets each week. Come shake the farmer&apos;s hand, sample
            the season, and take home something delicious.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {markets.map((market, i) => (
            <motion.div
              key={market.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -5 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={market.img}
                  alt={market.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute top-3 left-3 px-3 py-1 bg-yellow-400 text-amber-900 text-xs font-bold rounded-full">
                  {market.highlight}
                </span>
              </div>
              <div className="p-6">
                <h3
                  className="font-black text-amber-900 text-xl mb-2"
                  style={{ fontFamily: "var(--font-merriweather)" }}
                >
                  {market.name}
                </h3>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-green-700">📅</span>
                    <span className="font-semibold text-gray-700">{market.day}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span>🕗</span>
                    <span className="text-gray-600">{market.time}</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm">
                    <span>📍</span>
                    <span className="text-gray-500 leading-snug">{market.location}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                  {market.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-6 bg-green-700 rounded-3xl text-white flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div>
            <h4 className="font-bold text-xl mb-1" style={{ fontFamily: "var(--font-merriweather)" }}>
              Can&apos;t make it to the market?
            </h4>
            <p className="text-green-200 text-sm">
              Get farm-fresh produce delivered to your door. Home delivery available throughout the Portland Metro area.
            </p>
          </div>
          <a
            href="#signup"
            className="flex-shrink-0 px-6 py-3 rounded-full bg-yellow-400 text-amber-900 font-bold hover:bg-yellow-300 transition-colors whitespace-nowrap"
          >
            Start Home Delivery →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
