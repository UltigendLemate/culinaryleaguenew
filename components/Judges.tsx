"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { JUDGES } from "@/lib/data";

const TILTS = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];

export default function Judges() {
  return (
    <section id="judges" className="px-4 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label mb-3 text-flame">Tasting Every Plate</p>
            <h2 className="headline text-6xl md:text-8xl">
              The <span className="headline-outline">Officials</span>
            </h2>
          </div>
          <p className="script max-w-xs text-xl leading-snug text-cocoa">
            Industry palates with zero tolerance for bland — every round scored
            live.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-7 lg:grid-cols-4">
          {JUDGES.map((judge, i) => (
            <motion.div
              key={judge.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`poster-card-sm relative flex flex-col p-3 ${TILTS[i]} transition-transform duration-300 hover:-translate-y-1 hover:rotate-0`}
            >
              {judge.chief && (
                <span className="label absolute -right-3 -top-3 z-10 rotate-6 border-2 border-ink bg-flame px-2.5 py-1.5 text-[0.55rem] text-cream shadow-poster-sm">
                  Chief Jury
                </span>
              )}
              <div className="relative aspect-[3/4] overflow-hidden border-2 border-ink bg-parchment">
                <Image
                  src={judge.img}
                  alt={judge.name}
                  fill
                  sizes="(max-width: 768px) 90vw, 320px"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex flex-1 flex-col px-1 pb-1 pt-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="headline text-xl leading-tight md:text-[1.35rem]">
                    {judge.name}
                  </h3>
                  <span className="headline shrink-0 text-xl text-besan">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="script mt-1.5 text-sm leading-snug text-flame">
                  {judge.role}
                </p>
                <p className="mt-2 border-t-2 border-dashed border-ink/25 pt-2 font-archivo text-xs font-semibold leading-relaxed text-cocoa">
                  {judge.cred}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
