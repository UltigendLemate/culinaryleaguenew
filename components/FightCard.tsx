"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { TEAMS, type Contender } from "@/lib/data";

function ChefPortrait({
  chef,
  align,
}: {
  chef: Contender;
  align: "left" | "right";
}) {
  return (
    <div className="flex-1">
      <div className="relative aspect-[4/5] overflow-hidden border-[3px] border-ink bg-parchment">
        <Image
          src={chef.img}
          alt={chef.name}
          fill
          sizes="(max-width: 768px) 45vw, 260px"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className={`absolute bottom-0 ${
            align === "left" ? "left-0" : "right-0"
          } max-w-full bg-ink px-2.5 py-1.5`}
        >
          <p className="label text-[0.55rem] text-besan">{chef.city}</p>
        </div>
      </div>
      <h4 className="headline mt-3 text-xl leading-none md:text-2xl">
        {chef.name}
      </h4>
      <p className="script mt-1 text-sm text-cocoa">{chef.tag}</p>
    </div>
  );
}

export default function FightCard() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="fightcard" className="relative px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* header */}
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label mb-3 text-flame">Season 2 Roster · 2026</p>
            <h2 className="headline text-6xl md:text-8xl">
              The Fight
              <span className="headline-outline"> Card</span>
            </h2>
          </div>
          <p className="script max-w-xs text-xl leading-snug text-cocoa">
            Sixteen home chefs. Eight teams. Every one of them cooked their way
            here.
          </p>
        </div>

        {/* teams grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {TEAMS.map((team, idx) => {
            const isOpen = open === team.id;
            return (
              <motion.article
                key={team.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: (idx % 2) * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`poster-card group relative p-5 md:p-6 ${
                  idx % 2 === 0 ? "md:-rotate-1" : "md:rotate-1"
                } transition-transform duration-300 hover:rotate-0`}
              >
                {/* team number stamp */}
                <span className="stamp-num pointer-events-none absolute -top-7 right-4 text-7xl md:text-8xl">
                  {String(team.id).padStart(2, "0")}
                </span>

                <p className="label mb-4 text-cocoa">
                  Team {String(team.id).padStart(2, "0")}
                </p>

                <div className="flex items-stretch gap-3 md:gap-4">
                  <ChefPortrait chef={team.a} align="left" />

                  {/* VS badge */}
                  <div className="flex flex-col items-center justify-center">
                    <span className="flex h-12 w-12 shrink-0 -rotate-6 items-center justify-center rounded-full border-[3px] border-ink bg-besan shadow-poster-sm">
                      <span className="headline text-sm">&amp;</span>
                    </span>
                  </div>

                  <ChefPortrait chef={team.b} align="right" />
                </div>

                <button
                  onClick={() => setOpen(isOpen ? null : team.id)}
                  className="label mt-5 flex w-full items-center justify-between border-t-[3px] border-dashed border-ink pt-4 text-left transition-colors hover:text-flame"
                >
                  <span>{isOpen ? "Close dossier" : "Read team dossier"}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className="headline text-2xl leading-none"
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-4 pt-4 text-sm leading-relaxed text-cocoa">
                        <p>
                          <strong className="font-archivo font-bold text-ink">
                            {team.a.name} —{" "}
                          </strong>
                          {team.a.bio}
                        </p>
                        <p>
                          <strong className="font-archivo font-bold text-ink">
                            {team.b.name} —{" "}
                          </strong>
                          {team.b.bio}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
