"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FILMSTRIP, COLLAGE, HONOUR } from "@/lib/data";

const TILTS = ["-rotate-1", "rotate-1", "rotate-0", "-rotate-2", "rotate-2"];

export default function Moments() {
  return (
    <section
      id="moments"
      className="border-y-[3px] border-ink bg-parchment/60 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label mb-3 text-flame">Season One Scrapbook</p>
            <h2 className="headline text-6xl md:text-8xl">
              The <span className="headline-outline">Moments</span>
            </h2>
          </div>
          <p className="script max-w-xs text-xl leading-snug text-cocoa">
            Thirty-six frames from the first Battle of Besan — sweat, smoke,
            and score sheets.
          </p>
        </div>
      </div>

      {/* filmstrip marquee — full bleed */}
      <div className="mb-14 -rotate-1 border-y-[3px] border-ink bg-cream py-3">
        <div className="marquee-track items-center gap-4 pl-4">
          {[...FILMSTRIP, ...FILMSTRIP].map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="relative h-32 w-48 shrink-0 overflow-hidden border-2 border-ink md:h-40 md:w-60"
            >
              <Image
                src={src}
                alt="Season One event moment"
                fill
                sizes="240px"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* collage grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {COLLAGE.map((mt, i) => (
            <motion.figure
              key={mt.src}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.5,
                delay: (i % 4) * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`poster-card-sm group relative overflow-hidden p-2 ${TILTS[i % TILTS.length]} transition-transform duration-300 hover:z-10 hover:rotate-0 hover:scale-[1.03] ${
                mt.span === "wide"
                  ? "col-span-2"
                  : mt.span === "tall"
                    ? "row-span-2"
                    : ""
              }`}
            >
              <div
                className={`relative w-full overflow-hidden border-2 border-ink ${
                  mt.span === "tall" ? "h-full min-h-[24rem]" : "h-44 md:h-52"
                }`}
              >
                <Image
                  src={mt.src}
                  alt={mt.caption}
                  fill
                  sizes="(max-width: 768px) 50vw, 400px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="label px-1 pb-0.5 pt-2 text-[0.55rem] text-cocoa">
                {mt.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* roll of honour */}
        <div className="mt-20">
          <div className="mb-8 flex items-center gap-4">
            <h3 className="headline text-4xl md:text-5xl">
              Roll of <span className="text-flame">Honour</span>
            </h3>
            <div className="tear mt-2 flex-1" />
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {HONOUR.map((h, i) => (
              <motion.figure
                key={h.src}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className={`poster-card p-3 ${i === 0 ? "md:-rotate-1" : "md:rotate-1"} transition-transform duration-300 hover:rotate-0`}
              >
                <div className="relative aspect-[3/2] overflow-hidden border-2 border-ink">
                  <Image
                    src={h.src}
                    alt={h.caption}
                    fill
                    sizes="(max-width: 768px) 90vw, 600px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="flex items-center justify-between px-1 pb-1 pt-3">
                  <span className="headline text-lg md:text-xl">
                    {h.caption}
                  </span>
                  <span className="label rotate-2 border-2 border-ink bg-besan px-2 py-1 text-[0.5rem]">
                    Ed. 01
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
