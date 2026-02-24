"use client";

import { motion } from "framer-motion";

const plans = [
  {
    name: "Small Share",
    emoji: "🥬",
    price: 35,
    description: "Perfect for 1-2 people or those new to CSA",
    items: "6–8 varieties",
    lbs: "~8 lbs",
    examples: ["Mixed greens", "2 root vegetables", "Seasonal fruit", "Fresh herbs", "1 specialty item"],
    color: "bg-green-50 border-green-200",
    badge: null,
    btnColor: "bg-green-700 hover:bg-green-600",
  },
  {
    name: "Standard Share",
    emoji: "🧺",
    price: 55,
    description: "Our most popular option — ideal for 2-4 people",
    items: "10–12 varieties",
    lbs: "~14 lbs",
    examples: ["Mixed greens + kale", "4 root vegetables", "2 fruits", "Fresh herbs", "2 specialty items", "Seasonal flowers"],
    color: "bg-amber-900 border-amber-700 text-white",
    badge: "Most Popular",
    btnColor: "bg-yellow-400 hover:bg-yellow-300 text-amber-900",
  },
  {
    name: "Family Share",
    emoji: "👨‍👩‍👧‍👦",
    price: 75,
    description: "Feeds 4-6 people with generous seasonal abundance",
    items: "14–16 varieties",
    lbs: "~22 lbs",
    examples: ["Full greens selection", "6 root vegetables", "3 fruits", "Herbs + flowers", "3 specialty items", "Farm eggs (1 dozen)", "Farm newsletter"],
    color: "bg-amber-50 border-amber-200",
    badge: "Best Value",
    btnColor: "bg-amber-900 hover:bg-amber-800 text-white",
  },
];

export default function CSAProgram() {
  return (
    <section id="csa" className="section-pad bg-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-green-100 text-green-800 text-sm font-bold mb-4 tracking-wide uppercase">
            CSA Program
          </span>
          <h2
            className="text-3xl md:text-5xl font-black text-amber-900 mb-5"
            style={{ fontFamily: "var(--font-merriweather)" }}
          >
            Choose Your Weekly <span className="text-green-700">Share</span>
          </h2>
          <p className="text-lg text-amber-800 max-w-2xl mx-auto">
            All shares include certified organic produce picked fresh the morning of delivery.
            Flexible pickup or home delivery. Cancel or pause anytime.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className={`relative rounded-3xl border-2 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ${plan.color}`}
            >
              {plan.badge && (
                <div className="absolute top-0 left-0 right-0 py-2 text-center text-sm font-bold"
                  style={{ background: plan.badge === "Most Popular" ? "#FDE68A" : "#D97706", color: "#78350F" }}>
                  {plan.badge === "Most Popular" ? "⭐ " : "💎 "}{plan.badge}
                </div>
              )}
              <div className={`p-8 ${plan.badge ? "pt-14" : ""}`}>
                <div className="text-5xl mb-4">{plan.emoji}</div>
                <h3 className="text-2xl font-black mb-1" style={{ fontFamily: "var(--font-merriweather)" }}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-4 ${plan.name === "Standard Share" ? "text-amber-200" : "text-amber-700"}`}>
                  {plan.description}
                </p>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-black" style={{ fontFamily: "var(--font-merriweather)" }}>
                    ${plan.price}
                  </span>
                  <span className={`text-sm ${plan.name === "Standard Share" ? "text-amber-300" : "text-amber-600"}`}>
                    /week
                  </span>
                </div>
                <div className={`flex gap-3 text-sm mb-6 ${plan.name === "Standard Share" ? "text-amber-200" : "text-amber-600"}`}>
                  <span>📦 {plan.items}</span>
                  <span>⚖️ {plan.lbs}</span>
                </div>
                <ul className="space-y-2 mb-8">
                  {plan.examples.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm">
                      <svg className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className={plan.name === "Standard Share" ? "text-amber-100" : "text-amber-800"}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#signup"
                  className={`block text-center py-3.5 px-6 rounded-2xl font-bold transition-all shadow-md ${plan.btnColor}`}
                >
                  Join with {plan.name}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-amber-700"
        >
          {["🔒 No contracts, cancel anytime", "🚚 Free delivery over $55", "🌿 100% Certified Organic", "🤝 Farm satisfaction guarantee"].map((t) => (
            <span key={t} className="flex items-center gap-1 font-medium">{t}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
