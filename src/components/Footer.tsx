"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const footerLinks = {
  "CSA Program": ["Small Share", "Standard Share", "Family Share", "How It Works", "FAQs", "Delivery Areas"],
  "Visit the Farm": ["Farm Tours", "Farmers Markets", "Farm Store", "Events & Workshops", "School Visits", "Volunteer Days"],
  "About Us": ["Our Story", "Sustainability", "Certifications", "Press", "Careers", "Contact Us"],
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer className="bg-amber-950 text-amber-100">
      {/* Newsletter */}
      <div className="bg-gradient-to-r from-green-800 to-green-700 py-14">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-4xl mb-3">🌾</div>
            <h3 className="text-2xl md:text-3xl font-black text-white mb-3" style={{ fontFamily: "var(--font-merriweather)" }}>
              The HarvestField Weekly
            </h3>
            <p className="text-green-200 mb-6">
              What&apos;s in season, what&apos;s happening on the farm, and recipes for the week.
              Every Thursday morning.
            </p>
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 px-5 py-3 rounded-full bg-white text-gray-900 focus:outline-none text-sm font-medium"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-yellow-400 text-amber-900 font-bold hover:bg-yellow-300 transition-colors whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            ) : (
              <div className="text-white font-bold text-lg">
                🎉 Thanks! First newsletter arrives Thursday.
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Main */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🌾</span>
              <div>
                <div className="font-black text-xl text-white" style={{ fontFamily: "var(--font-merriweather)" }}>
                  HarvestField
                </div>
                <div className="text-yellow-400 text-xs">Organic Farms</div>
              </div>
            </div>
            <p className="text-amber-400 text-sm leading-relaxed mb-5">
              Family-owned, USDA Certified Organic farm in Junction City, Oregon. Growing food
              with love since 1978. CSA, farmers markets, and farm tours.
            </p>
            <div className="space-y-2 text-sm text-amber-400 mb-5">
              <p>📍 4892 Harvest Road, Junction City, OR 97448</p>
              <p>📞 (541) 555-0198</p>
              <p>✉️ hello@harvestfieldfarms.com</p>
              <p>🕐 Farm Store: Tue–Sun 9AM–5PM</p>
            </div>
            <div className="flex gap-3">
              {["📸", "👍", "🐦", "▶️"].map((icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-amber-900 hover:bg-green-700 flex items-center justify-center transition-colors text-sm">
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="font-bold text-white mb-4 text-sm tracking-wider uppercase" style={{ fontFamily: "var(--font-merriweather)" }}>
                {heading}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-amber-400 hover:text-yellow-300 text-sm transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="flex flex-wrap gap-3 items-center py-6 border-t border-amber-900 border-b border-amber-900 mb-6">
          {["🌿 USDA Certified Organic", "🐝 Bee Friendly Farm Certified", "♻️ Oregon Green Business", "🌍 Certified B Corp"].map((cert) => (
            <span key={cert} className="px-3 py-1.5 bg-amber-900 rounded-full text-xs font-medium text-amber-300">
              {cert}
            </span>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-amber-600">
          <p>© 2026 HarvestField Farms LLC. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-amber-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-amber-300 transition-colors">Terms</a>
            <a href="#" className="hover:text-amber-300 transition-colors">CSA Agreement</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
