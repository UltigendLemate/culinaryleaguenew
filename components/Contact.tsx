"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import emailjs from "@emailjs/browser";

const INFO = [
  {
    title: "HQ",
    lines: [
      "Hammer Management & Marketing Services",
      "M-68, Guru Harkishan Nagar, New Delhi - 110087",
    ],
  },
  {
    title: "Phone",
    lines: ["+91 98111 36837", "+91 98103 15463"],
  },
  {
    title: "Email",
    lines: ["sanjayhammer@gmail.com", "rajathammer@gmail.com"],
  },
];

const inputCls =
  "w-full border-[3px] border-ink bg-cream px-4 py-3.5 font-archivo text-ink placeholder:text-cocoa/50 focus:outline-none focus:border-flame focus:shadow-poster-sm transition-all";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    try {
      await emailjs.send(
        "service_vu9nhui",
        "template_g6wd567",
        { ...form, website: "culinary" },
        "Ls8HTlnAMkyl7Ss-J"
      );
      setSent(true);
      setForm({ name: "", email: "", phone: "", message: "" });
      setTimeout(() => setSent(false), 6000);
    } catch (err) {
      console.error(err);
      alert("Couldn't send — please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="contact" className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label mb-3 text-flame">
              Queries · Sponsorships · Press
            </p>
            <h2 className="headline text-6xl md:text-8xl">
              Talk to the <span className="headline-outline">Desk</span>
            </h2>
          </div>
          <p className="script max-w-xs text-xl leading-snug text-cocoa">
            We reply within two working days — promise.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr]">
          {/* info column */}
          <div className="space-y-6">
            {INFO.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="poster-card-sm p-5"
              >
                <p className="label mb-2 text-flame">{card.title}</p>
                {card.lines.map((l) => (
                  <p
                    key={l}
                    className="font-archivo font-semibold leading-relaxed text-ink"
                  >
                    {l}
                  </p>
                ))}
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="poster-card-sm -rotate-1 p-2.5 transition-transform duration-300 hover:rotate-0"
            >
              <div className="relative h-60 overflow-hidden border-2 border-ink">
                <Image
                  src="/moments/m35.jpg"
                  alt="Culinary League Season One"
                  fill
                  sizes="480px"
                  className="object-cover object-top"
                />
              </div>
              <p className="label px-1 pb-0.5 pt-2 text-[0.55rem] text-cocoa">
                See you at the arena — Edition Two
              </p>
            </motion.div>
            <p className="script pl-1 text-lg text-cocoa">
              Get connected with just an e-mail — doubts, queries, problems,
              suggestions. All welcome.
            </p>
          </div>

          {/* form */}
          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="poster-card space-y-5 p-6 md:p-9"
          >
            {sent && (
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="border-[3px] border-leaf bg-leaf/10 px-4 py-3 font-archivo font-bold text-leaf"
              >
                ✓ Message sent — we'll be in touch.
              </motion.p>
            )}
            <div className="grid gap-5 md:grid-cols-2">
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                placeholder="Your name"
                required
                className={inputCls}
              />
              <input
                name="phone"
                value={form.phone}
                onChange={onChange}
                placeholder="Phone"
                className={inputCls}
              />
            </div>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              placeholder="Email address"
              required
              className={inputCls}
            />
            <textarea
              name="message"
              value={form.message}
              onChange={onChange}
              placeholder="Your message — sponsorship, participation, press…"
              rows={5}
              required
              className={`${inputCls} resize-none`}
            />
            <button type="submit" disabled={busy} className="ticket w-full justify-center disabled:opacity-60">
              {busy ? "Sending…" : "Send it over →"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
