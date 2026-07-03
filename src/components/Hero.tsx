"use client";

import { motion } from "framer-motion";
import { ChevronDown, MapPin } from "lucide-react";
import Link from "next/link";
import { siteData } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grain">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest-900 via-forest-950 to-forest-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(255,167,38,0.12),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_60%,rgba(79,195,247,0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(61,107,50,0.2),transparent_60%)]" />

      {/* Geological bridge shapes */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <svg
          className="absolute bottom-0 left-0 w-full h-[60%]"
          viewBox="0 0 1440 600"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 600 L0 400 Q360 200 720 350 Q1080 500 1440 250 L1440 600 Z"
            fill="url(#bridgeGrad1)"
          />
          <path
            d="M0 600 L0 450 Q360 300 720 420 Q1080 540 1440 380 L1440 600 Z"
            fill="url(#bridgeGrad2)"
            opacity="0.6"
          />
          <path
            d="M0 600 L0 500 Q360 400 720 480 Q1080 560 1440 450 L1440 600 Z"
            fill="url(#bridgeGrad3)"
            opacity="0.4"
          />
          <defs>
            <linearGradient id="bridgeGrad1" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#3d6b32" />
              <stop offset="1" stopColor="#111f0f" />
            </linearGradient>
            <linearGradient id="bridgeGrad2" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#689f38" />
              <stop offset="1" stopColor="#1a2e16" />
            </linearGradient>
            <linearGradient id="bridgeGrad3" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#ffa726" />
              <stop offset="1" stopColor="#243d1f" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-bridge-400/40"
          style={{
            left: `${15 + i * 14}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center pt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-bridge-400">
            <MapPin size={12} />
            Batroun District · {siteData.elevation}
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-display text-5xl font-light leading-tight tracking-tight sm:text-7xl md:text-8xl"
        >
          <span className="block text-limestone-100">Chatine</span>
          <span className="block text-gradient-gold font-semibold">365</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mx-auto mt-6 max-w-2xl text-lg font-light leading-relaxed text-limestone-200/80 sm:text-xl"
        >
          {siteData.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-3 font-display text-xl italic text-waterfall-400/90 sm:text-2xl"
        >
          {siteData.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <Link
            href="#about"
            className="group relative overflow-hidden rounded-full bg-gradient-to-r from-bridge-500 to-bridge-600 px-8 py-3.5 text-sm font-semibold text-forest-950 shadow-lg shadow-bridge-500/25 transition-transform hover:scale-105"
          >
            Discover Chatine
          </Link>
          <Link
            href="#contact"
            className="rounded-full border border-white/15 px-8 py-3.5 text-sm font-medium text-limestone-200 transition-all hover:border-bridge-400/50 hover:text-bridge-400"
          >
            Get Involved
          </Link>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-20 grid grid-cols-2 gap-6 sm:grid-cols-4"
        >
          {siteData.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-3xl font-semibold text-gradient-gold sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs uppercase tracking-widest text-limestone-300/50">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <Link href="#about" aria-label="Scroll down">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-1 text-limestone-300/40"
          >
            <span className="text-[10px] uppercase tracking-widest">Explore</span>
            <ChevronDown size={20} />
          </motion.div>
        </Link>
      </motion.div>
    </section>
  );
}
