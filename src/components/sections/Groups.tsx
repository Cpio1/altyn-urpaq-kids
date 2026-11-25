"use client";

import { useLang } from "@/lib/i18n";
import { Reveal } from "../Reveal";
import { SectionTitle } from "../SectionTitle";
import { Sky, Wave } from "../Sky";
import { Chick, Flower, Grass, Leaf, RoundTree, Sprout, Tulip, Butterfly, Squirrel, Ladybug } from "../decor/Forest";

/** Большой Байтерек — дерево жизни с золотым «яйцом» в кроне. */
function BaiterekTree({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 160 170" className={className}>
      <path d="M72 168c4-30 4-56 0-80h16c-4 24-4 50 0 80z" fill="#8D5F3C" />
      <path d="M80 120c-14-6-24-16-30-28M80 108c12-6 22-14 28-26" stroke="#8D5F3C" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M80 6c34 0 62 18 70 46 4 14-6 24-20 24 10 8 8 22-6 26-10 3-20 0-26-6-6 8-30 8-36 0-6 6-16 9-26 6-14-4-16-18-6-26-14 0-24-10-20-24C18 24 46 6 80 6z" fill="#5A9A47" />
      <path d="M80 18c26 0 46 12 54 32-14-8-30-10-54-10s-40 2-54 10c8-20 28-32 54-32z" fill="#80BB69" />
      <circle cx="80" cy="44" r="14" fill="#F6CC55" />
      <circle cx="76" cy="40" r="4" fill="#fff" opacity=".6" />
      <circle cx="40" cy="62" r="5" fill="#EFA47F" />
      <circle cx="120" cy="64" r="5" fill="#EFA47F" />
      <circle cx="60" cy="82" r="4" fill="#F6CC55" />
      <circle cx="104" cy="84" r="4" fill="#F6CC55" />
    </svg>
  );
}

function FlowerFrame({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 200 200" className={className} preserveAspectRatio="none">
      {Array.from({ length: 8 }).map((_, i) => (
        <ellipse key={i} cx="100" cy="46" rx="44" ry="48" fill={i % 2 ? "#F6CC55" : "#F7B865"} transform={`rotate(${i * 45} 100 100)`} />
      ))}
      <circle cx="100" cy="100" r="70" fill="#FDE3A4" />
    </svg>
  );
}

type GroupKey = "baiterek" | "balausa" | "balapan";

function AgeBadge({ text, className }: { text: string; className: string }) {
  return <span className={`leaf-shape inline-flex items-center px-4 py-1.5 text-base font-black text-white shadow-sm lg:text-[clamp(0.95rem,2.2vh,1.2rem)] ${className}`}>{text}</span>;
}

function GroupText({ k, badge, nameColor }: { k: GroupKey; badge: string; nameColor: string }) {
  const { t } = useLang();
  const g = t.groups.items[k];
  return (
    <>
      <p className="text-xs font-extrabold tracking-wider text-cocoa/70 uppercase lg:text-[clamp(0.7rem,1.6vh,0.85rem)]">{g.type}</p>
      <h3 className={`mt-0.5 text-[1.7rem] leading-none font-black lg:text-[clamp(1.6rem,4.6vh,2.6rem)] ${nameColor}`}>«{g.name}»</h3>
      <div className="mt-2.5">
        <AgeBadge text={g.age} className={badge} />
      </div>
    </>
  );
}

export function Groups() {
  const { t } = useLang();

  return (
    <section id="groups" aria-labelledby="groups-title" className="section section-screen bg-cream py-14 lg:py-[4vh]">
      <Sky
        clouds={[
          { top: "5%", left: "6%", w: "64px", color: "#E4D6F5" },
          { top: "10%", left: "82%", w: "76px", color: "#CFE9F5", slow: true },
          { top: "48%", left: "48%", w: "44px", color: "#FDE7C8", hideMobile: true },
        ]}
      />
      <div aria-hidden className="dots pointer-events-none absolute inset-0 -z-10 opacity-40" />
      <div className="mx-auto w-full max-w-7xl px-4 lg:px-8">
        <SectionTitle id="groups-title" title={t.groups.title} lead={t.groups.lead} accent="#EFA47F" />

        {/* ---------- Десктоп: три разные композиции ---------- */}
        <div className="mt-[3vh] hidden h-[min(60vh,500px)] grid-cols-3 items-end gap-[3vw] lg:grid">
          {/* Байтерек */}
          <Reveal variant="up" className="wiggle-on-hover relative h-full">
            <div className="blob-a absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-br from-moss to-leaf shadow-[0_20px_40px_-28px_rgba(47,90,42,.8)]" />
            <BaiterekTree className="wiggle-target absolute bottom-[44%] left-1/2 h-[54%] -translate-x-1/2" />
            <Squirrel className="hop absolute right-[8%] bottom-[54%] w-[16%]" />
            <Leaf className="sway absolute top-[6%] left-[10%] w-[7%]" />
            <div className="absolute inset-x-0 bottom-[8%] text-center">
              <GroupText k="baiterek" badge="bg-forest" nameColor="text-forest" />
            </div>
            <Grass className="absolute bottom-0 left-[6%] w-[22%]" color="#5A9A47" />
          </Reveal>

          {/* Балауса */}
          <Reveal variant="up" delay={120} className="wiggle-on-hover relative h-full">
            <div className="absolute inset-x-[2%] bottom-[2%] aspect-square max-h-[86%]">
              <FlowerFrame className="spin-slow-hover absolute inset-0 h-full w-full drop-shadow-[0_18px_22px_rgba(224,169,42,.3)]" />
              <div className="absolute inset-[22%] flex flex-col items-center justify-center text-center">
                <GroupText k="balausa" badge="bg-[#C0663D]" nameColor="text-[#B4642F]" />
              </div>
            </div>
            <Tulip className="wiggle-target sway absolute top-[2%] left-[16%] w-[10%]" color="#EFA47F" />
            <Flower className="sway-alt absolute top-[4%] right-[14%] w-[11%]" color="#F6CC55" center="#EFA47F" />
            <Sprout className="sway absolute top-[0%] left-[44%] w-[12%]" />
            <Butterfly className="arc-fly absolute top-[14%] right-[38%] w-[10%]" />
            <Flower className="sway absolute -bottom-[1%] -left-[2%] w-[9%]" color="#EFA47F" />
            <Sprout className="sway-alt absolute right-[0%] bottom-[0%] w-[11%]" />
          </Reveal>

          {/* Балапан */}
          <Reveal variant="up" delay={240} className="wiggle-on-hover relative h-full">
            <div className="egg absolute inset-x-[6%] bottom-0 h-[78%] bg-gradient-to-b from-[#FFF1C2] to-[#FBDF8E] shadow-[0_20px_40px_-28px_rgba(224,169,42,.9)]" />
            <Chick className="wiggle-target hop absolute top-[2%] left-1/2 w-[34%] -translate-x-1/2" />
            <div className="absolute inset-x-0 bottom-[14%] text-center">
              <GroupText k="balapan" badge="bg-[#A87A10]" nameColor="text-[#A87A10]" />
            </div>
            <Ladybug className="bob absolute right-[12%] bottom-[44%] w-[8%]" />
            <svg aria-hidden viewBox="0 0 40 30" className="absolute bottom-[2%] left-[8%] w-[13%]">
              <path d="M4 14c0 8 7 14 16 14s16-6 16-14l-5 4-5-6-6 6-6-6-5 6z" fill="#FFF9ED" stroke="#E9DCC3" strokeWidth="1.5" />
            </svg>
          </Reveal>
        </div>

        {/* ---------- Мобильная версия: «ветка» с тремя домиками ---------- */}
        <div className="relative mt-8 flex flex-col gap-5 lg:hidden">
          <svg aria-hidden viewBox="0 0 20 300" preserveAspectRatio="none" className="absolute top-4 bottom-4 left-1/2 -z-10 h-[calc(100%-2rem)] w-5 -translate-x-1/2">
            <path d="M10 0c-8 50 8 100 0 150s8 100 0 150" stroke="#B9DDA1" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray="1 12" />
          </svg>

          <Reveal variant="left" className="blob-a relative flex items-center gap-3 bg-gradient-to-br from-moss to-leaf/80 py-5 pr-4 pl-3">
            <RoundTree className="sway w-[30%] max-w-[110px] shrink-0" color="#5A9A47" />
            <div>
              <GroupText k="baiterek" badge="bg-forest" nameColor="text-forest" />
            </div>
          </Reveal>

          <Reveal variant="right" className="blob-c relative flex flex-row-reverse items-center gap-3 bg-gradient-to-bl from-[#FDE3A4] to-[#F7B865] py-5 pr-3 pl-5 text-right">
            <div className="relative w-[28%] max-w-[100px] shrink-0">
              <Flower className="sway w-[60%]" color="#EFA47F" />
              <Tulip className="sway-alt absolute right-0 bottom-0 w-[38%]" color="#FFF9ED" />
              <Sprout className="absolute bottom-0 left-[-6%] w-[34%]" />
            </div>
            <div>
              <GroupText k="balausa" badge="bg-[#C0663D]" nameColor="text-[#9A5226]" />
            </div>
          </Reveal>

          <Reveal variant="left" className="egg relative flex items-center gap-3 bg-gradient-to-b from-[#FFF1C2] to-[#FBDF8E] py-6 pr-4 pl-4">
            <Chick className="hop w-[28%] max-w-[96px] shrink-0" />
            <div>
              <GroupText k="balapan" badge="bg-[#A87A10]" nameColor="text-[#8A6410]" />
            </div>
          </Reveal>
        </div>
      </div>
      <Wave color="#FDF1D6" />
    </section>
  );
}
