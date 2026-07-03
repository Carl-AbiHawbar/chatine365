"use client";

import { motion } from "framer-motion";
import { siteData } from "@/lib/data";

export function Seasons() {
  return (
    <section id="seasons" className="relative py-32 grain">
      <div className="absolute inset-0 bg-gradient-to-b from-forest-900/80 via-forest-950 to-forest-950" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-bridge-400">
            All Year Round
          </span>
          <h2 className="mt-3 font-display text-4xl font-light sm:text-5xl md:text-6xl">
            Ready to experience all{" "}
            <span className="text-gradient-gold">seasons</span> of Chatine?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-limestone-300/70">
            Connect, follow, and be part of the community — every season brings
            new stories to discover.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteData.seasons.map((season, i) => (
            <motion.div
              key={season.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group relative overflow-hidden rounded-3xl"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-b ${season.color}`}
              />
              <div className="glass-panel relative flex h-full min-h-[320px] flex-col justify-between rounded-3xl p-7 transition-transform group-hover:-translate-y-1">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-limestone-300/50">
                    {season.theme}
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-semibold">
                    {season.name}
                  </h3>
                </div>
                <ul className="mt-6 space-y-2">
                  {season.activities.map((activity) => (
                    <li
                      key={activity}
                      className="flex items-center gap-2 text-sm text-limestone-300/70"
                    >
                      <span className="h-1 w-1 shrink-0 rounded-full bg-bridge-400" />
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
