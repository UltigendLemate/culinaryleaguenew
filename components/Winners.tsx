"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Winners() {
  return (
    <section id="winners" className="px-4 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <p className="label mb-3 text-flame">Crowned At Last</p>
          <h2 className="headline text-6xl md:text-8xl">
            The <span className="headline-outline">Winners</span>
          </h2>
          <p className="script mx-auto mt-4 max-w-md text-xl leading-snug text-cocoa">
            Second Edition champions — the plate that beat every other plate.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="poster-card mx-auto max-w-2xl -rotate-1 p-3 transition-transform duration-300 hover:rotate-0"
        >
          <div className="relative aspect-[4/3] overflow-hidden border-2 border-ink">
            <Image
              src="/winners/second-edition-winners.jpeg"
              alt="Palak Jain and Lakshita Gupta, Culinary League Second Edition Winners"
              fill
              sizes="(max-width: 768px) 90vw, 640px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 px-1 pb-1 pt-4">
            <h3 className="headline text-2xl leading-tight md:text-3xl">
              Palak Jain &amp; Lakshita Gupta
            </h3>
            <span className="label rotate-2 border-2 border-ink bg-besan px-2.5 py-1.5 text-[0.55rem]">
              Ed. 02 Champions
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
