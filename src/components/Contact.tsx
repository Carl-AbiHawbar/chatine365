"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Instagram, Send, CheckCircle } from "lucide-react";
import { siteData } from "@/lib/data";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(255,167,38,0.08),transparent_50%)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-bridge-400">
              Get Involved
            </span>
            <h2 className="mt-3 font-display text-4xl font-light sm:text-5xl">
              Connect with{" "}
              <span className="text-gradient-gold">Chatine 365</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-limestone-300/70">
              You can support Chatine 365 in many ways — volunteer your time
              and skills, follow our journey, or reach out to learn how you can
              contribute to projects and events that make a lasting impact.
            </p>

            <div className="mt-10 space-y-5">
              <a
                href={`mailto:${siteData.email}`}
                className="flex items-center gap-4 rounded-2xl glass-panel p-5 transition-all hover:border-bridge-500/30"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-bridge-500/10">
                  <Mail size={20} className="text-bridge-400" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-limestone-300/50">
                    Email
                  </p>
                  <p className="font-medium text-limestone-100">
                    {siteData.email}
                  </p>
                </div>
              </a>

              <a
                href={siteData.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl glass-panel p-5 transition-all hover:border-bridge-500/30"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-bridge-500/10">
                  <Instagram size={20} className="text-bridge-400" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-limestone-300/50">
                    Instagram
                  </p>
                  <p className="font-medium text-limestone-100">@chatine365</p>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="glass-panel rounded-3xl p-8 lg:p-10">
              <h3 className="font-display text-2xl font-semibold">
                Get in touch
              </h3>
              <p className="mt-2 text-sm text-limestone-300/60">
                Send us a message and we&apos;ll get back to you.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-8 flex flex-col items-center py-12 text-center"
                >
                  <CheckCircle size={48} className="text-cedar-400" />
                  <p className="mt-4 font-display text-xl">Thank you!</p>
                  <p className="mt-2 text-sm text-limestone-300/60">
                    We&apos;ve received your message and will be in touch soon.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="firstName"
                        className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-limestone-300/50"
                      >
                        First Name
                      </label>
                      <input
                        id="firstName"
                        name="firstName"
                        required
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-limestone-100 outline-none transition-colors focus:border-bridge-500/50"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="lastName"
                        className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-limestone-300/50"
                      >
                        Last Name
                      </label>
                      <input
                        id="lastName"
                        name="lastName"
                        required
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-limestone-100 outline-none transition-colors focus:border-bridge-500/50"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-limestone-300/50"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-limestone-100 outline-none transition-colors focus:border-bridge-500/50"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-limestone-300/50"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-limestone-100 outline-none transition-colors focus:border-bridge-500/50"
                    />
                  </div>
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-bridge-500 to-bridge-600 py-3.5 text-sm font-semibold text-forest-950 transition-transform hover:scale-[1.02]"
                  >
                    <Send size={16} />
                    Submit
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
