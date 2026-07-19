import Image from "next/image";
import { LINKS } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t-[3px] border-ink bg-ink px-4 pb-10 pt-14 text-paper md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-wrap items-start justify-between gap-10">
          <div className="max-w-sm">
            <div className="mb-4 flex items-center gap-3">
              <Image
                src="/mainlogo.png"
                alt="Culinary League"
                width={52}
                height={52}
                className="h-13 w-13 rounded-full border-2 border-besan bg-cream object-contain"
              />
              <p className="headline text-2xl text-paper">Culinary League</p>
            </div>
            <p className="script text-parchment/75">
              Making food personal — real talent from home kitchens, brought to
              the national stage.
            </p>
          </div>

          <div>
            <p className="label mb-4 text-besan">Navigate</p>
            <ul className="space-y-2 font-archivo font-semibold">
              {[
                ["Fight Card", "#fightcard"],
                ["Rounds", "#rounds"],
                ["Moments", "#moments"],
                ["Backers", "#backers"],
                ["Contact", "#contact"],
              ].map(([t, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-parchment/80 transition-colors hover:text-flame"
                  >
                    {t}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label mb-4 text-besan">Act</p>
            <ul className="space-y-2 font-archivo font-semibold">
              <li>
                <a
                  href={LINKS.register}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-parchment/80 transition-colors hover:text-flame"
                >
                  Register a team ↗
                </a>
              </li>
              <li>
                <a
                  href="#moments"
                  className="text-parchment/80 transition-colors hover:text-flame"
                >
                  Season One moments
                </a>
              </li>
              <li>
                <a
                  href={LINKS.ihe}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-parchment/80 transition-colors hover:text-flame"
                >
                  IHE Expo ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-paper/30 pt-6">
          <p className="label text-parchment/60">
            © 2026 Culinary League · Presented by Agropure
          </p>
          <p className="label text-parchment/60">
            Hammer Management &amp; Marketing Services
          </p>
        </div>
      </div>
    </footer>
  );
}
