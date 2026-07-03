"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Leaf, Globe } from "lucide-react";
import { siteData } from "@/lib/data";

const iconMap = {
  users: Users,
  leaf: Leaf,
  globe: Globe,
};

export function ThreeBridges() {
  const [active, setActive] = useState(0);

  return (
    <section id="bridges" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,167,38,0.06),transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-bridge-400">
            Three Bridges of Chatine 365
          </span>
          <h2 className="mt-3 font-display text-4xl font-light sm:text-5xl md:text-6xl">
            Inspired by the{" "}
            <span className="text-gradient-gold">Baatara Gorge</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-limestone-300/70">
            Three natural bridges span a dramatic limestone chasm — symbolizing
            the connections Chatine 365 seeks to build.
          </p>
        </motion.div>

        {/* Bridge visualization */}
        <div className="relative mx-auto mt-16 max-w-4xl">
          <svg viewBox="0 0 800 200" className="w-full h-auto">
            <defs>
              <linearGradient id="archGrad" x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#ffa726" stopOpacity="0.8" />
                <stop stopColor="#ff8f00" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            {[0, 1, 2].map((i) => (
              <motion.path
                key={i}
                d={`M ${120 + i * 240} 180 Q ${220 + i * 240} ${80 - i * 15} ${320 + i * 240} 180`}
                fill="none"
                stroke={active === i ? "url(#archGrad)" : "rgba(255,255,255,0.15)"}
                strokeWidth={active === i ? 4 : 2}
                initial={false}
                animate={{
                  strokeWidth: active === i ? 4 : 2,
                  opacity: active === i ? 1 : 0.4,
                }}
                transition={{ duration: 0.4 }}
                className="cursor-pointer"
                onClick={() => setActive(i)}
              />
            ))}
            <line
              x1="60"
              y1="180"
              x2="740"
              y2="180"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* Bridge tabs */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          {siteData.bridges.map((bridge, i) => {
            const Icon = iconMap[bridge.icon as keyof typeof iconMap];
            return (
              <button
                key={bridge.id}
                type="button"
                onClick={() => setActive(i)}
                className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                  active === i
                    ? "bg-bridge-500/20 text-bridge-400 border border-bridge-500/40"
                    : "text-limestone-300/60 border border-transparent hover:border-white/10"
                }`}
              >
                <Icon size={16} />
                Bridge {i + 1}
              </button>
            );
          })}
        </div>

        {/* Active bridge content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="mx-auto mt-10 max-w-2xl text-center"
          >
            <span className="text-xs uppercase tracking-widest text-bridge-400">
              {siteData.bridges[active].subtitle}
            </span>
            <h3 className="mt-2 font-display text-3xl font-semibold">
              {siteData.bridges[active].title}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-limestone-300/70">
              {siteData.bridges[active].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
