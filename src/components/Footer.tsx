import Link from "next/link";
import { Instagram, Mail, MapPin } from "lucide-react";
import { siteData } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-forest-900 grain">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="font-display text-2xl font-semibold">Chatine</span>
              <span className="font-display text-2xl font-light text-bridge-400">
                365
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-limestone-300/70">
              {siteData.tagline}
            </p>
            <p className="mt-4 text-xs text-limestone-300/50">
              A joint project of {siteData.partners.join(" & ")}
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-bridge-400">
              Explore
            </h4>
            <ul className="space-y-2 text-sm text-limestone-300/70">
              <li>
                <Link href="#about" className="hover:text-bridge-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#bridges" className="hover:text-bridge-400 transition-colors">
                  Three Bridges
                </Link>
              </li>
              <li>
                <Link href="#heritage" className="hover:text-bridge-400 transition-colors">
                  Natural Heritage
                </Link>
              </li>
              <li>
                <Link href="#seasons" className="hover:text-bridge-400 transition-colors">
                  All Seasons
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-bridge-400">
              Connect
            </h4>
            <ul className="space-y-3 text-sm text-limestone-300/70">
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-bridge-400" />
                <a
                  href={`mailto:${siteData.email}`}
                  className="hover:text-bridge-400 transition-colors"
                >
                  {siteData.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Instagram size={14} className="text-bridge-400" />
                <a
                  href={siteData.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-bridge-400 transition-colors"
                >
                  @chatine365
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 shrink-0 text-bridge-400" />
                <span>{siteData.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-limestone-300/40">
            © {new Date().getFullYear()} Chatine 365. All rights reserved.
          </p>
          <p className="text-xs text-limestone-300/40">
            Etymology: Syriac &ldquo;chotin&rdquo; — to drink
          </p>
        </div>
      </div>
    </footer>
  );
}
