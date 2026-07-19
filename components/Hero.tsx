"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { EVENT_DATE, LINKS } from "@/lib/data";

function useCountdown() {
  const [left, setLeft] = useState<{
    d: string;
    h: string;
    m: string;
    s: string;
  } | null>(null);

  useEffect(() => {
    const target = new Date(EVENT_DATE).getTime();
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      const pad = (n: number) => String(n).padStart(2, "0");
      setLeft({ d: pad(d), h: pad(h), m: pad(m), s: pad(s) });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return left;
}

const rise = {
  hidden: { opacity: 0, y: 36 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.08 * i, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  const left = useCountdown();

  return (
    <header className="relative flex flex-col overflow-hidden md:h-svh">
      {/* top bar */}
      <div className="flex shrink-0 items-center justify-between border-b-[3px] border-ink px-4 py-3 md:px-8 short:py-2">
        <div className="flex items-center gap-3">
          <Image
            src="/mainlogo.png"
            alt="Culinary League"
            width={44}
            height={44}
            className="h-11 w-11 object-contain"
          />
          <span className="label hidden sm:block">
            Culinary League · Second Edition
          </span>
        </div>
        <nav className="hidden items-center gap-6 md:flex">
          {[
            ["Fight Card", "#fightcard"],
            ["Rounds", "#rounds"],
            ["Moments", "#moments"],
            ["Backers", "#backers"],
            ["Contact", "#contact"],
          ].map(([t, href]) => (
            <a
              key={href}
              href={href}
              className="label transition-colors hover:text-flame"
            >
              {t}
            </a>
          ))}
        </nav>
        <a
          href={LINKS.register}
          target="_blank"
          rel="noopener noreferrer"
          className="label border-[3px] border-ink bg-besan px-4 py-2 shadow-poster-sm transition-transform hover:-translate-y-0.5"
        >
          Register
        </a>
      </div>

      <div className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-4 pb-12 pt-8 md:min-h-0 md:grid-cols-[1.15fr_1fr] md:gap-12 md:px-8 md:py-4">
        {/* LEFT — the poster type */}
        <div className="relative z-10">
          <motion.p
            variants={rise}
            initial="hidden"
            animate="show"
            custom={0}
            className="label mb-3 inline-block border-2 border-ink bg-cream px-3 py-1.5 short:mb-2"
          >
            Agropure presents · at IHE Expo 2026
          </motion.p>

          <h1 className="headline text-[clamp(3.4rem,10.5vw,9rem)] md:text-[clamp(3.2rem,9.2vh,8.5rem)] short:text-[clamp(2.6rem,8vh,4.8rem)]">
            <motion.span
              variants={rise}
              initial="hidden"
              animate="show"
              custom={1}
              className="block"
            >
              Culinary
            </motion.span>
            <motion.span
              variants={rise}
              initial="hidden"
              animate="show"
              custom={2}
              className="headline-outline block"
            >
              League
            </motion.span>
            <motion.span
              variants={rise}
              initial="hidden"
              animate="show"
              custom={3}
              className="block text-flame"
            >
              2026
            </motion.span>
          </h1>

          <motion.p
            variants={rise}
            initial="hidden"
            animate="show"
            custom={4}
            className="script mt-4 max-w-md text-xl leading-snug text-cocoa md:mt-5 md:text-2xl short:mt-3 short:text-lg"
          >
            Eight teams. Three rounds. One humble ingredient —{" "}
            <span className="text-flame">besan</span> — elevated to glory.
          </motion.p>

          <motion.div
            variants={rise}
            initial="hidden"
            animate="show"
            custom={5}
            className="mt-6 flex flex-wrap items-center gap-5 md:mt-7 short:mt-4 short:gap-4"
          >
            <a
              href={LINKS.register}
              target="_blank"
              rel="noopener noreferrer"
              className="ticket short:!px-6 short:!py-3"
            >
              Register Now <span aria-hidden>→</span>
            </a>
            <a
              href="#moments"
              className="ticket ticket--ghost short:!px-6 short:!py-3"
            >
              Relive Season One
            </a>
          </motion.div>

          {/* countdown */}
          <motion.div
            variants={rise}
            initial="hidden"
            animate="show"
            custom={6}
            className="mt-6 md:mt-7 short:mt-4"
          >
            <p className="label mb-2.5 text-cocoa short:mb-2">
              Kitchen opens in
            </p>
            <div className="flex gap-3">
              {(
                [
                  [left?.d, "Days"],
                  [left?.h, "Hrs"],
                  [left?.m, "Min"],
                  [left?.s, "Sec"],
                ] as const
              ).map(([val, unit]) => (
                <div
                  key={unit}
                  className="poster-card-sm w-16 py-2 text-center md:w-[4.5rem] short:w-14 short:py-1.5"
                >
                  <div className="headline text-2xl tabular-nums md:text-3xl short:text-xl">
                    {val ?? "--"}
                  </div>
                  <div className="label mt-0.5 text-[0.55rem] text-cocoa">
                    {unit}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* RIGHT — poster collage */}
        <div className="relative mx-auto w-full max-w-md md:max-w-[min(26rem,60vh)] lg:max-w-[min(29rem,64vh)]">
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: 3 }}
            animate={{ opacity: 1, y: 0, rotate: 2 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="poster-card relative rotate-2 p-4"
          >
            <Image
              src="/battleOfBesan.png"
              alt="Battle of Besan"
              width={640}
              height={420}
              className="w-full object-contain"
              priority
            />
            <div className="tear mt-2 pt-3">
              <div className="flex items-end justify-between gap-3">
                <p className="headline text-2xl text-flame md:text-3xl">
                  08 Aug 2026
                </p>
                <p className="label pb-1 text-right leading-relaxed text-cocoa">
                  India Expo Centre &amp; Mart
                  <br />
                  Greater Noida, NCR
                </p>
              </div>
            </div>
          </motion.div>

          {/* agropure stamp */}
          <motion.div
            initial={{ scale: 0.5, rotate: -20, opacity: 0 }}
            animate={{ scale: 1, rotate: -8, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 14,
              delay: 0.85,
            }}
            className="poster-card-sm absolute -left-4 -top-5 w-32 -rotate-8 bg-cream p-2.5 md:-left-8 md:w-36"
          >
            <p className="label mb-1 text-[0.5rem] text-cocoa">Presented by</p>
            <Image
              src="/agropure.png"
              alt="Agropure"
              width={180}
              height={70}
              className="w-full object-contain"
            />
          </motion.div>

          {/* 2nd edition burst */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 220,
              damping: 12,
              delay: 1.05,
            }}
            className="absolute -right-3 -top-7 flex h-20 w-20 rotate-12 items-center justify-center rounded-full border-[3px] border-ink bg-flame text-center shadow-poster-sm md:-right-5 md:h-24 md:w-24"
          >
            <p className="headline text-sm leading-tight text-cream md:text-base">
              2nd
              <br />
              <span className="text-[0.6rem] tracking-widest md:text-xs">
                Edition
              </span>
            </p>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
