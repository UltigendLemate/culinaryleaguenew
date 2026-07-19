"use client";

import { motion } from "framer-motion";
import { ROUNDS, DAY_SCHEDULE, ENTRY_RULES, LINKS } from "@/lib/data";

export default function Rounds() {
  return (
    <section
      id="rounds"
      className="relative border-y-[3px] border-ink bg-ink px-4 py-20 text-paper md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label mb-3 text-besan">Match Format · One Day</p>
            <h2 className="headline text-6xl text-paper md:text-8xl">
              Three{" "}
              <span
                className="text-transparent"
                style={{ WebkitTextStroke: "2.5px #FAF4E8" }}
              >
                Rounds
              </span>
            </h2>
          </div>
          <p className="script max-w-xs text-xl leading-snug text-parchment/80">
            Ninety minutes at a time, besan goes from street corner to centre
            stage.
          </p>
        </div>

        {/* rounds as fixture rows */}
        <div className="mb-16 space-y-5">
          {ROUNDS.map((r, i) => (
            <motion.div
              key={r.no}
              initial={{ opacity: 0, x: i % 2 ? 60 : -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="group grid items-center gap-4 border-[3px] border-paper/90 bg-ink p-5 transition-colors hover:bg-flame md:grid-cols-[auto_1fr_auto] md:gap-8 md:p-7"
            >
              <span
                className="headline text-6xl text-transparent md:text-8xl"
                style={{ WebkitTextStroke: "2px #EDA612" }}
              >
                R{r.no}
              </span>
              <div>
                <h3 className="headline text-2xl text-paper md:text-4xl">
                  {r.title}
                </h3>
                <p className="script mt-2 max-w-xl text-parchment/80 group-hover:text-cream">
                  {r.desc}
                </p>
              </div>
              <div className="text-left md:text-right">
                <p className="headline text-3xl text-besan md:text-4xl">
                  {r.time}
                </p>
                <p className="label mt-1 text-parchment/70 group-hover:text-cream">
                  {r.judging}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* day schedule + entry rules */}
        <div className="grid gap-10 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="label mb-6 text-besan">Matchday Schedule — 8 Aug</h3>
            <ul>
              {DAY_SCHEDULE.map((s) => (
                <li
                  key={s.time}
                  className="flex items-baseline gap-5 border-b border-dashed border-paper/30 py-3.5"
                >
                  <span className="headline w-20 shrink-0 text-2xl text-flame">
                    {s.time}
                  </span>
                  <span className="font-archivo font-semibold text-parchment">
                    {s.label}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative border-[3px] border-besan p-6 md:p-8"
          >
            <span className="label absolute -top-3 left-6 bg-ink px-3 text-besan">
              Who can enter
            </span>
            <ul className="space-y-3.5">
              {ENTRY_RULES.map((rule) => (
                <li key={rule} className="flex gap-3 text-parchment">
                  <span className="text-besan" aria-hidden>
                    ✦
                  </span>
                  <span className="font-archivo">{rule}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={LINKS.register}
                target="_blank"
                rel="noopener noreferrer"
                className="ticket ticket--besan"
              >
                Claim a Station
              </a>
              <p className="headline rotate-[-2deg] text-xl text-flame">
                First apply, first chosen!
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
