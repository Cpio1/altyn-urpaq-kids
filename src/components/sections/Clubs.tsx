"use client";

import { useState } from "react";
import type { ClubKey } from "@/config/clubs";
import { useLang } from "@/lib/i18n";
import { ClubModal } from "./ClubModal";
import { Reveal } from "../Reveal";
import { SectionTitle } from "../SectionTitle";
import { Sky, Wave } from "../Sky";
import { ChevronIcon } from "../decor/Icons";
import { AbacusIcon, ArtIcon, DanceIcon, TaekwondoIcon, Leaf, Flower, Butterfly, Owl, Sprout } from "../decor/Forest";

const clubs: { key: ClubKey; Icon: typeof DanceIcon; shape: string; bg: string; accent: string; offset: string; rot: string }[] = [
  { key: "dance", Icon: DanceIcon, shape: "blob-a", bg: "from-[#FFCBB8] to-peach", accent: "#EE7A35", offset: "lg:translate-y-[6vh]", rot: "-rotate-2" },
  { key: "taekwondo", Icon: TaekwondoIcon, shape: "blob-d", bg: "from-[#D3EFBF] to-moss", accent: "#479A2E", offset: "lg:-translate-y-[2vh]", rot: "rotate-2" },
  { key: "art", Icon: ArtIcon, shape: "blob-c", bg: "from-[#FFEEAA] to-sun", accent: "#C98A1A", offset: "lg:translate-y-[5vh]", rot: "-rotate-1" },
  { key: "math", Icon: AbacusIcon, shape: "blob-e", bg: "from-[#E7DAFB] to-lilac", accent: "#8457CF", offset: "lg:-translate-y-[3vh]", rot: "rotate-1" },
];

export function Clubs() {
  const { t } = useLang();
  const [open, setOpen] = useState<ClubKey | null>(null);
  const current = clubs.find((c) => c.key === open);

  return (
    <section id="clubs" aria-labelledby="clubs-title" className="section section-screen bg-[#FFEADB] py-14 lg:py-[4vh]">
      <Sky
        clouds={[
          { top: "8%", left: "4%", w: "60px", color: "#B0E2FB" },
          { top: "4%", left: "64%", w: "72px", color: "#ffffff", slow: true },
          { top: "84%", left: "28%", w: "50px", color: "#D9C6F6", hideMobile: true },
        ]}
      />
      <div aria-hidden className="bg-confetti pointer-events-none absolute inset-0 -z-10 opacity-80" />
      <div aria-hidden className="blob-e morph absolute top-[30%] -left-24 -z-10 h-64 w-64 bg-sun/35" />
      <div aria-hidden className="blob-a morph absolute -right-16 bottom-0 -z-10 h-64 w-64 bg-peach/30" />

      <div className="mx-auto w-full max-w-7xl px-4 lg:px-8">
        <SectionTitle id="clubs-title" title={t.clubs.title} lead={t.clubs.lead} accent="#B18AE8" />

        <div className="relative mt-8 lg:mt-[4vh]">
          {/* лиана с листочками, соединяющая кружки (только десктоп) */}
          <svg aria-hidden viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute inset-x-0 top-1/2 hidden h-28 -translate-y-1/2 lg:block">
            <path d="M0 60c100-50 200 50 300 0s200-50 300 0 200 50 300 0 200-50 300 0" stroke="#A3DA86" strokeWidth="6" fill="none" strokeLinecap="round" />
          </svg>
          <Leaf className="sway absolute top-[38%] left-[24%] hidden w-5 lg:block" />
          <Leaf className="sway-alt absolute top-[58%] left-[49%] hidden w-5 lg:block" color="#FFD43B" />
          <Leaf className="sway absolute top-[36%] left-[74%] hidden w-5 lg:block" color="#FF9854" />

          <ul className="relative grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-x-5 lg:grid-cols-4 lg:gap-[2.4vw]">
            {clubs.map((c, i) => {
              const item = t.clubs.items[c.key];
              return (
                <Reveal as="li" key={c.key} variant="pop" delay={i * 110} className={`${c.offset} ${i % 2 ? "translate-y-6 lg:translate-y-0" : ""}`}>
                  <button
                    type="button"
                    onClick={() => setOpen(c.key)}
                    aria-haspopup="dialog"
                    className={`wiggle-on-hover group ${c.shape} relative flex h-full w-full cursor-pointer flex-col items-center bg-gradient-to-b ${c.bg} px-3 pt-4 pb-5 text-center shadow-[0_18px_30px_-22px_rgba(91,62,42,.6)] transition-[transform,border-radius] duration-700 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-2 hover:rotate-0 lg:px-5 lg:pt-[2.4vh] lg:pb-[3vh] ${c.rot}`}
                  >
                    <div className="blob-b flex aspect-square w-[66%] max-w-[150px] items-center justify-center bg-white/75 lg:w-[min(58%,20vh)]">
                      <c.Icon className="wiggle-target w-[78%]" />
                    </div>
                    <h3 className="mt-2.5 text-[15px] leading-tight font-black sm:text-base lg:mt-[1.6vh] lg:text-[clamp(1rem,2.5vh,1.35rem)]" style={{ color: c.accent }}>
                      {item.name}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-snug font-semibold text-cocoa/75 sm:text-sm lg:text-[clamp(0.8rem,1.8vh,0.98rem)]">{item.note}</p>
                    <span
                      className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/85 px-3 py-1 text-[12.5px] font-extrabold shadow-sm transition-transform duration-300 group-hover:scale-105 sm:text-sm lg:mt-[1.2vh]"
                      style={{ color: c.accent }}
                    >
                      {t.clubs.open}
                      <ChevronIcon className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </ul>

          <Owl className="bob absolute -top-14 right-[2%] hidden w-12 lg:block" />
          <Butterfly className="arc-fly absolute -top-10 left-[6%] w-9 lg:w-11" />
          <Flower className="sway absolute -bottom-12 left-[46%] hidden w-7 lg:block" color="#B18AE8" />
          <Sprout className="sway absolute right-[30%] -bottom-12 hidden w-8 lg:block" />
        </div>
      </div>
      <ClubModal club={open} onClose={() => setOpen(null)} Icon={current?.Icon} accent={current?.accent} bg={current?.bg} />
      <Wave color="#DEF3FD" />
    </section>
  );
}
