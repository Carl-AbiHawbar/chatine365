"use client";

import { motion } from "framer-motion";
import {
  Heart,
  Sprout,
  Mountain,
  BookOpen,
  Compass,
} from "lucide-react";
import { siteData } from "@/lib/data";

const iconMap = {
  heart: Heart,
  sprout: Sprout,
  mountain: Mountain,
  "book-open": BookOpen,
  compass: Compass,
};

export function FocusAreas() {
  return (
    <section className="relative py-32 grain">
      <div className="absolute inset-0 bg-gradient-to-b from-forest-950 to-forest-900/80" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-cedar-400">
            Our Focus Areas
          </span>
          <h2 className="mt-3 font-display text-4xl font-light sm:text-5xl">
            Building a sustainable future
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteData.focusAreas.map((area, i) => {
            const Icon = iconMap[area.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`group glass-panel rounded-2xl p-7 transition-all hover:-translate-y-1 hover:border-cedar-500/30 ${
                  i === 4 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cedar-500/10 transition-colors group-hover:bg-cedar-500/20">
                  <Icon size={22} className="text-cedar-400" />
                </div>
                <h3 className="font-display text-lg font-semibold">{area.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-limestone-300/65">
                  {area.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
