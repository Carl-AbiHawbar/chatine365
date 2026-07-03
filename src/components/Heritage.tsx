"use client";

import { motion } from "framer-motion";
import { siteData } from "@/lib/data";

export function Heritage() {
  return (
    <section id="heritage" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(79,195,247,0.06),transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-waterfall-400">
              Natural Heritage
            </span>
            <h2 className="mt-3 font-display text-4xl font-light leading-tight sm:text-5xl">
              A village lost in{" "}
              <span className="text-gradient-water">lush nature</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-limestone-300/70">
              At the top of the large village of Tannourine stands Chatine — a
              pleasant little village distinguished by greenery, houses buried
              under abundant vegetation, and a breathtaking view of the entire
              valley beneath it.
            </p>
            <p className="mt-4 text-sm italic text-limestone-300/50">
              Etymology: Syriac origin, &ldquo;chotin&rdquo;, meaning &ldquo;to drink&rdquo;
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {siteData.heritage.map((item, i) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`glass-panel group rounded-2xl p-6 transition-all hover:-translate-y-1 ${
                  i === 0 ? "sm:col-span-2" : ""
                }`}
              >
                <span className="inline-block rounded-full bg-waterfall-500/10 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-waterfall-400">
                  {item.highlight}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold group-hover:text-waterfall-400 transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-limestone-300/60">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
