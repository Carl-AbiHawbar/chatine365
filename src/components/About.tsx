"use client";

import { motion } from "framer-motion";
import { Target, Eye, Users } from "lucide-react";
import { siteData } from "@/lib/data";

const cards = [
  {
    icon: Target,
    title: "Our Mission",
    text: siteData.mission,
    accent: "border-bridge-500/30",
  },
  {
    icon: Eye,
    title: "Our Vision",
    text: siteData.vision,
    accent: "border-waterfall-500/30",
  },
  {
    icon: Users,
    title: "Who We Are",
    text: siteData.whoWeAre,
    accent: "border-cedar-500/30",
  },
];

export function About() {
  return (
    <section id="about" className="relative py-32 grain">
      <div className="absolute inset-0 bg-gradient-to-b from-forest-950 via-forest-900/50 to-forest-950" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-bridge-400">
            About Us
          </span>
          <h2 className="mt-3 font-display text-4xl font-light leading-tight sm:text-5xl md:text-6xl">
            Where geology, culture, and{" "}
            <span className="text-gradient-water">community</span> converge
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-12 grid gap-8 lg:grid-cols-2"
        >
          <div className="space-y-6 text-base leading-relaxed text-limestone-300/80">
            <p>{siteData.about.intro}</p>
            <p>{siteData.about.history}</p>
          </div>
          <div className="glass-panel rounded-3xl p-8 lg:p-10">
            <p className="text-base leading-relaxed text-limestone-200/90">
              {siteData.about.project}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {siteData.partners.map((partner) => (
                <span
                  key={partner}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-bridge-400"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`glass-panel rounded-2xl border-t-2 ${card.accent} p-8 transition-transform hover:-translate-y-1`}
            >
              <card.icon size={28} className="mb-4 text-bridge-400" />
              <h3 className="font-display text-xl font-semibold">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-limestone-300/70">
                {card.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
