"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

type BookingState = "idle" | "submitting" | "success";

const tourOptions = [
  { time: "9:00 AM", available: true },
  { time: "11:00 AM", available: true },
  { time: "1:00 PM", available: false },
  { time: "3:00 PM", available: true },
];

const highlights = [
  { icon: "🌱", text: "Walk the growing fields" },
  { icon: "🐔", text: "Meet our free-range chickens" },
  { icon: "🧑‍🌾", text: "Q&A with a farmer" },
  { icon: "🍅", text: "Taste seasonal produce" },
  { icon: "📚", text: "Learn organic methods" },
  { icon: "🛒", text: "Farm store access" },
];

export default function FarmTour() {
  const [form, setForm] = useState({ name: "", email: "", date: "", time: "", party: "2" });
  const [state, setState] = useState<BookingState>("idle");
  const [selectedTime, setSelectedTime] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setState("submitting");
    setTimeout(() => setState("success"), 1500);
  };

  return (
    <section id="tour" className="section-pad bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-yellow-100 text-amber-800 text-sm font-bold mb-6 tracking-wide uppercase">
              Farm Tours
            </span>
            <h2
              className="text-3xl md:text-4xl font-black text-amber-900 mb-5 leading-tight"
              style={{ fontFamily: "var(--font-merriweather)" }}
            >
              Walk the Land That Feeds You
            </h2>
            <p className="text-amber-700 leading-relaxed mb-6">
              There&apos;s no better way to understand your food than to see where it grows.
              Our 90-minute guided farm tours give you an intimate look at organic farming in
              action — from seed to harvest.
            </p>

            <div className="relative h-56 rounded-2xl overflow-hidden mb-6 shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=700&q=80"
                alt="Farm tour in progress"
                fill
                className="object-cover"
              />
            </div>

            <div className="flex items-center gap-6 p-4 bg-amber-50 rounded-2xl border border-amber-200 mb-6">
              <div className="text-center">
                <div className="text-2xl font-black text-amber-900" style={{ fontFamily: "var(--font-merriweather)" }}>$18</div>
                <div className="text-xs text-amber-600">per adult</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black text-amber-900" style={{ fontFamily: "var(--font-merriweather)" }}>$8</div>
                <div className="text-xs text-amber-600">per child (5-12)</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black text-green-700" style={{ fontFamily: "var(--font-merriweather)" }}>Free</div>
                <div className="text-xs text-amber-600">under 5 yrs</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black text-amber-900" style={{ fontFamily: "var(--font-merriweather)" }}>90</div>
                <div className="text-xs text-amber-600">min tour</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {highlights.map((h) => (
                <div key={h.text} className="flex items-center gap-2 text-sm text-amber-800">
                  <span>{h.icon}</span>
                  <span>{h.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-amber-900 rounded-3xl overflow-hidden shadow-2xl"
          >
            <AnimatePresence mode="wait">
              {state === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-12 text-center"
                >
                  <div className="text-6xl mb-4">🌾</div>
                  <h3 className="text-2xl font-black text-white mb-3" style={{ fontFamily: "var(--font-merriweather)" }}>
                    Tour Booked!
                  </h3>
                  <p className="text-amber-200">
                    We&apos;ll email your confirmation shortly. We can&apos;t wait to welcome you to the farm!
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="p-8"
                >
                  <h3 className="text-2xl font-black text-white mb-6" style={{ fontFamily: "var(--font-merriweather)" }}>
                    Book a Tour
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-amber-300 mb-1.5 uppercase">Your Name *</label>
                        <input required name="name" value={form.name} onChange={handleChange}
                          placeholder="Jane Smith"
                          className="w-full px-4 py-3 rounded-xl bg-amber-800 border border-amber-700 text-white placeholder-amber-500 focus:outline-none focus:border-yellow-400 text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-amber-300 mb-1.5 uppercase">Party Size</label>
                        <select name="party" value={form.party} onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-amber-800 border border-amber-700 text-white focus:outline-none focus:border-yellow-400 text-sm">
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                            <option key={n} value={n}>{n} {n === 1 ? "person" : "people"}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-amber-300 mb-1.5 uppercase">Email *</label>
                      <input required type="email" name="email" value={form.email} onChange={handleChange}
                        placeholder="jane@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-amber-800 border border-amber-700 text-white placeholder-amber-500 focus:outline-none focus:border-yellow-400 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-amber-300 mb-1.5 uppercase">Preferred Date *</label>
                      <input required type="date" name="date" value={form.date} onChange={handleChange}
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full px-4 py-3 rounded-xl bg-amber-800 border border-amber-700 text-white focus:outline-none focus:border-yellow-400 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-amber-300 mb-3 uppercase">Tour Time *</label>
                      <div className="grid grid-cols-2 gap-2">
                        {tourOptions.map((t) => (
                          <button
                            key={t.time}
                            type="button"
                            disabled={!t.available}
                            onClick={() => { setSelectedTime(t.time); setForm((p) => ({ ...p, time: t.time })); }}
                            className={`py-2.5 px-4 rounded-xl text-sm font-semibold transition-all ${
                              !t.available
                                ? "bg-amber-800/50 text-amber-600 cursor-not-allowed line-through"
                                : selectedTime === t.time
                                ? "bg-yellow-400 text-amber-900"
                                : "bg-amber-800 text-amber-200 hover:bg-amber-700 border border-amber-700"
                            }`}
                          >
                            {t.time}
                            {!t.available && " (Full)"}
                          </button>
                        ))}
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={state === "submitting" || !form.date || !selectedTime}
                      className="w-full py-4 rounded-2xl bg-green-600 text-white font-bold text-lg hover:bg-green-500 transition-all shadow-lg disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                    >
                      {state === "submitting" ? "Booking..." : "Reserve My Spot →"}
                    </button>
                    <p className="text-center text-xs text-amber-400">
                      Tours run Thursday – Sunday. Closed on major holidays.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
