"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SPONSORS, LINKS } from "@/lib/data";

export default function Backers() {
  return (
    <section id="backers" className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label mb-3 text-flame">Fuelling the League</p>
            <h2 className="headline text-6xl md:text-8xl">
              The <span className="headline-outline">Backers</span>
            </h2>
          </div>
          <p className="script max-w-xs text-xl leading-snug text-cocoa">
            The brands and institutions putting real weight behind home-chef
            talent.
          </p>
        </div>

        {/* organisers row */}
        <div className="mb-12 grid gap-6 md:grid-cols-2">
          <motion.a
            href={LINKS.ihe}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="poster-card group flex items-center gap-6 p-6 md:-rotate-1"
          >
            <div className="relative h-24 w-40 shrink-0 md:h-28 md:w-52">
              <Image
                src="/ihe.png"
                alt="IHE Expo"
                fill
                className="object-contain"
              />
            </div>
            <div>
              <p className="label mb-1 text-flame">Host & Organiser</p>
              <h3 className="headline text-2xl md:text-3xl">IHE Expo 2026</h3>
              <p className="script mt-1 text-sm text-cocoa">
                India's premier B2B hospitality expo — the arena where the
                League goes live.
              </p>
            </div>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="poster-card flex items-center gap-6 p-6 md:rotate-1"
          >
            <div className="relative h-24 w-40 shrink-0 md:h-28 md:w-52">
              <Image
                src="/fnblogo.png"
                alt="Bakery Review — F&B magazine"
                fill
                className="object-contain"
              />
            </div>
            <div>
              <p className="label mb-1 text-flame">Co-organiser · Media</p>
              <h3 className="headline text-2xl md:text-3xl">Bakery Review</h3>
              <p className="script mt-1 text-sm text-cocoa">
                By Hammer Publishers — chronicling India's F&amp;B and bakery
                trade.
              </p>
            </div>
          </motion.div>
        </div>

        {/* sponsor logo marquee */}
        <div className="poster-card overflow-hidden py-6">
          <div className="marquee-track items-center gap-14 px-7">
            {[...SPONSORS, ...SPONSORS].map((s, i) => (
              <div
                key={`${s.name}-${i}`}
                className="relative h-16 w-32 shrink-0 opacity-90 transition-opacity hover:opacity-100 md:h-20 md:w-40"
                title={s.name}
              >
                <Image
                  src={s.img}
                  alt={s.name}
                  fill
                  sizes="160px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        <p className="label mt-6 text-center text-cocoa">
          Monin · Sigma · DKG · Euro Foods · Cranberry · Butler · Anupam ·
          Venus · Lots Wholesale · Ashwini Publicity &amp; more
        </p>
      </div>
    </section>
  );
}
