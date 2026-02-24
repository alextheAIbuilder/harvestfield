"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type FormState = "idle" | "submitting" | "success";
type ShareSize = "small" | "standard" | "family";
type DeliveryType = "delivery" | "pickup";

const sharePrices: Record<ShareSize, number> = { small: 35, standard: 55, family: 75 };
const pickupLocations = [
  "Portland – Alberta Arts District",
  "Portland – NW 23rd Ave",
  "Lake Oswego – Town Center",
  "Beaverton – Cedar Mill",
  "Gresham – Main Street",
  "Direct to Farm – Junction City",
];

export default function CSASignupForm() {
  const [share, setShare] = useState<ShareSize>("standard");
  const [delivery, setDelivery] = useState<DeliveryType>("pickup");
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", zip: "",
    pickup: pickupLocations[0],
    startDate: "",
  });
  const [state, setState] = useState<FormState>("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setState("submitting");
    setTimeout(() => setState("success"), 1800);
  };

  return (
    <section id="signup" className="section-pad bg-gradient-to-br from-green-900 to-green-800 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-yellow-400/10 rounded-full translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-60 h-60 bg-amber-900/20 rounded-full -translate-x-1/2 translate-y-1/2" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-yellow-400/20 border border-yellow-400/30 text-yellow-300 text-sm font-bold mb-4 tracking-wide uppercase">
            Join the CSA
          </span>
          <h2
            className="text-3xl md:text-5xl font-black text-white mb-4"
            style={{ fontFamily: "var(--font-merriweather)" }}
          >
            Start Your Farm Fresh <span className="text-yellow-400">Journey</span>
          </h2>
          <p className="text-green-200 text-lg max-w-2xl mx-auto">
            Signup takes 2 minutes. Cancel or pause anytime. Delivery/pickup starts the following week.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {state === "success" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl p-12 text-center shadow-2xl"
            >
              <div className="text-8xl mb-6">🌾</div>
              <h3 className="text-3xl font-black text-amber-900 mb-4" style={{ fontFamily: "var(--font-merriweather)" }}>
                Welcome to the Farm Family!
              </h3>
              <p className="text-amber-700 text-lg mb-4">
                Your CSA membership is confirmed. We&apos;ll email you your first box details and
                pickup/delivery info within 24 hours.
              </p>
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-green-100 rounded-full text-green-800 font-bold">
                🥬 {share.charAt(0).toUpperCase() + share.slice(1)} Share — ${sharePrices[share]}/week
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="p-8 md:p-10">
                {/* Step 1: Share Size */}
                <div className="mb-8">
                  <h3 className="font-black text-amber-900 text-xl mb-4" style={{ fontFamily: "var(--font-merriweather)" }}>
                    1. Choose Your Share
                  </h3>
                  <div className="grid grid-cols-3 gap-3">
                    {(["small", "standard", "family"] as ShareSize[]).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setShare(s)}
                        className={`p-4 rounded-2xl border-2 text-center transition-all ${
                          share === s
                            ? "border-green-700 bg-green-50"
                            : "border-gray-200 hover:border-amber-300"
                        }`}
                      >
                        <div className="text-2xl mb-1">
                          {s === "small" ? "🥬" : s === "standard" ? "🧺" : "👨‍👩‍👧‍👦"}
                        </div>
                        <div className="font-bold text-amber-900 text-sm capitalize">{s}</div>
                        <div className="text-green-700 font-black">${sharePrices[s]}/wk</div>
                        {s === "standard" && (
                          <span className="text-xs bg-green-700 text-white px-2 py-0.5 rounded-full">Popular</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 2: Delivery */}
                <div className="mb-8">
                  <h3 className="font-black text-amber-900 text-xl mb-4" style={{ fontFamily: "var(--font-merriweather)" }}>
                    2. Pickup or Delivery?
                  </h3>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {(["pickup", "delivery"] as DeliveryType[]).map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDelivery(d)}
                        className={`p-4 rounded-2xl border-2 text-center transition-all ${
                          delivery === d ? "border-green-700 bg-green-50" : "border-gray-200 hover:border-amber-300"
                        }`}
                      >
                        <div className="text-2xl mb-1">{d === "pickup" ? "🏪" : "🚚"}</div>
                        <div className="font-bold text-amber-900 capitalize">{d}</div>
                        <div className="text-xs text-gray-500">
                          {d === "pickup" ? "6 locations available" : "+$5/week, metro area"}
                        </div>
                      </button>
                    ))}
                  </div>

                  {delivery === "pickup" ? (
                    <select name="pickup" value={form.pickup} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-600 focus:outline-none text-gray-800 text-sm bg-white">
                      {pickupLocations.map((loc) => (
                        <option key={loc} value={loc}>{loc}</option>
                      ))}
                    </select>
                  ) : (
                    <div className="grid sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <input name="address" value={form.address} onChange={handleChange}
                          placeholder="Street Address"
                          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-600 focus:outline-none text-gray-800 text-sm" />
                      </div>
                      <input name="zip" value={form.zip} onChange={handleChange}
                        placeholder="ZIP Code"
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-600 focus:outline-none text-gray-800 text-sm" />
                    </div>
                  )}
                </div>

                {/* Step 3: Contact */}
                <div className="mb-8">
                  <h3 className="font-black text-amber-900 text-xl mb-4" style={{ fontFamily: "var(--font-merriweather)" }}>
                    3. Your Details
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase">First Name *</label>
                      <input required name="firstName" value={form.firstName} onChange={handleChange} placeholder="Jane"
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-600 focus:outline-none text-gray-800 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Last Name *</label>
                      <input required name="lastName" value={form.lastName} onChange={handleChange} placeholder="Smith"
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-600 focus:outline-none text-gray-800 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Email *</label>
                      <input required type="email" name="email" value={form.email} onChange={handleChange} placeholder="jane@example.com"
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-600 focus:outline-none text-gray-800 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Phone</label>
                      <input name="phone" value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000"
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-600 focus:outline-none text-gray-800 text-sm" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase">Start Date *</label>
                      <input required type="date" name="startDate" value={form.startDate} onChange={handleChange}
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-600 focus:outline-none text-gray-800 text-sm" />
                    </div>
                  </div>
                </div>

                {/* Summary */}
                <div className="bg-amber-50 rounded-2xl p-5 mb-6 border border-amber-200 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-amber-900">
                      {share.charAt(0).toUpperCase() + share.slice(1)} Share
                      {delivery === "delivery" ? " + Delivery" : " · Pickup"}
                    </div>
                    <div className="text-sm text-amber-600">Billed weekly · Cancel anytime</div>
                  </div>
                  <div className="text-2xl font-black text-green-700" style={{ fontFamily: "var(--font-merriweather)" }}>
                    ${sharePrices[share] + (delivery === "delivery" ? 5 : 0)}/wk
                  </div>
                </div>

                <motion.button
                  type="submit"
                  disabled={state === "submitting"}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-5 rounded-2xl bg-gradient-to-r from-green-700 to-green-600 text-white font-black text-xl hover:from-green-600 hover:to-green-500 transition-all shadow-xl disabled:opacity-70"
                >
                  {state === "submitting" ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Processing...
                    </span>
                  ) : (
                    "Join HarvestField CSA 🌾"
                  )}
                </motion.button>
                <p className="text-center text-xs text-gray-400 mt-3">
                  🔒 Secure signup · No hidden fees · Pause or cancel anytime
                </p>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
