"use client";

import { useLang } from "@/lib/i18n";
import { Reveal } from "../Reveal";
import { SectionTitle } from "../SectionTitle";
import { Sky, Wave } from "../Sky";
import { Hedgehog, Leaf, Mushroom, Owl, Flower, Sprout, Butterfly } from "../decor/Forest";

type FactKey = "age" | "groups" | "language" | "meals" | "clubs" | "hours";

const facts: { key: FactKey; bg: string; shape: string; pos: string; delay: number }[] = [
  { key: "age", bg: "bg-sun", shape: "blob-a", pos: "left-[2%] top-[4%]", delay: 0 },
  { key: "groups", bg: "bg-peach/80", shape: "blob-c", pos: "right-[2%] top-[0%]", delay: 80 },
  { key: "language", bg: "bg-sky", shape: "blob-e", pos: "left-[-2%] top-[40%]", delay: 160 },
  { key: "meals", bg: "bg-moss", shape: "blob-b", pos: "right-[-3%] top-[36%]", delay: 240 },
  { key: "clubs", bg: "bg-lilac", shape: "blob-f", pos: "left-[6%] bottom-[2%]", delay: 320 },
  { key: "hours", bg: "bg-rose", shape: "blob-d", pos: "right-[4%] bottom-[0%]", delay: 400 },
];

/** Большое сказочное дерево-домик, на ветвях которого «растут» факты. */
function StoryTree({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 300 320" className={className}>
      <ellipse cx="150" cy="306" rx="120" ry="12" fill="#65B849" opacity=".35" />
      <path d="M128 306c8-40 8-80 2-120h40c-6 40-6 80 2 120z" fill="#8D5F3C" />
      <path d="M150 230c-24-10-44-30-56-54M152 210c22-8 40-26 50-48" stroke="#8D5F3C" strokeWidth="10" strokeLinecap="round" fill="none" />
      {/* дупло-окошко */}
      <ellipse cx="150" cy="262" rx="12" ry="16" fill="#5B3E2A" />
      <ellipse cx="150" cy="262" rx="7" ry="10" fill="#FFD43B" opacity=".85" />
      <circle cx="150" cy="118" r="86" fill="#65B849" />
      <circle cx="84" cy="160" r="52" fill="#65B849" />
      <circle cx="218" cy="156" r="54" fill="#65B849" />
      <circle cx="110" cy="82" r="40" fill="#7FC463" />
      <circle cx="196" cy="90" r="36" fill="#52AA36" />
      <circle cx="120" cy="70" r="18" fill="#fff" opacity=".18" />
      {[
        [96, 120, "#FF9854"],
        [176, 66, "#FFD43B"],
        [214, 150, "#FF9854"],
        [130, 170, "#FFD43B"],
        [70, 170, "#FFD43B"],
        [168, 130, "#F2654A"],
      ].map(([x, y, c], i) => (
        <circle key={i} cx={x as number} cy={y as number} r="7" fill={c as string} />
      ))}
    </svg>
  );
}

export function About() {
  const { t } = useLang();

  return (
    <section id="about" aria-labelledby="about-title" className="section section-screen bg-[#E6F6D6] py-14 lg:py-[4vh]">
      <Sky
        clouds={[
          { top: "6%", left: "70%", w: "70px", color: "#ffffff" },
          { top: "14%", left: "40%", w: "52px", color: "#FFDFAE", slow: true, hideMobile: true },
          { top: "80%", left: "46%", w: "60px", color: "#B0E2FB", hideMobile: true },
        ]}
      />
      <div aria-hidden className="blob-b morph absolute top-[20%] -right-24 -z-10 h-72 w-72 bg-sun/30" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:px-8">
        {/* Текст — справа на десктопе, сверху на мобильном */}
        <div className="lg:order-2">
          <SectionTitle id="about-title" title={t.about.title} lead={t.about.lead} align="responsive" />
          <Reveal variant="right" className="relative mx-auto mt-6 max-w-xl lg:mx-0 lg:mt-[3vh]">
            <div className="blob-f relative bg-white/85 px-7 py-7 shadow-[0_18px_40px_-26px_rgba(47,90,42,.55)] lg:px-10 lg:py-[4vh]">
              <Leaf className="sway absolute -top-4 left-10 h-8 w-7" color="#65B849" />
              <Leaf className="sway-alt absolute -top-3 left-16 h-6 w-5 rotate-12" color="#FFD43B" />
              <p className="text-[15px] leading-relaxed font-semibold text-cocoa/90 lg:text-[clamp(0.95rem,2.1vh,1.12rem)]">{t.about.text}</p>
            </div>
            <Hedgehog className="hop-late absolute -bottom-6 -left-2 w-16 lg:-left-8 lg:w-20" />
            <Mushroom className="absolute -right-1 -bottom-4 w-9 lg:w-11" />
            <Flower className="sway absolute right-10 -bottom-5 w-6" color="#FFD43B" center="#FF9854" />
          </Reveal>
        </div>

        {/* Десктоп: дерево с фактами */}
        <div className="relative mx-auto hidden aspect-[1.1] h-[min(62vh,540px)] lg:order-1 lg:block">
          <StoryTree className="absolute inset-x-[18%] top-[6%] bottom-0 h-[94%] w-[64%]" />
          <Owl className="bob absolute top-[40%] left-[44%] w-[10%]" />
          <Butterfly className="arc-fly absolute top-[0%] left-[40%] w-[8%]" />
          {facts.map((f) => (
            <Reveal key={f.key} variant="pop" delay={f.delay} className={`absolute ${f.pos} w-[30%]`}>
              <div className={`${f.shape} ${f.bg} wiggle-on-hover flex aspect-[1.25] flex-col items-center justify-center px-3 text-center shadow-[0_12px_24px_-18px_rgba(47,90,42,.7)] transition-transform duration-500 hover:-translate-y-1`}>
                <span className="wiggle-target block text-[clamp(1.3rem,3.6vh,2.2rem)] leading-none font-black text-forest">{t.about.facts[f.key].value}</span>
                <span className="mt-1 block text-[clamp(0.72rem,1.6vh,0.9rem)] leading-tight font-bold text-cocoa/80">{t.about.facts[f.key].label}</span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Мобильная композиция: «тропинка» из камушков-фактов */}
        <ul className="relative mx-auto grid w-full max-w-md grid-cols-2 gap-x-3 gap-y-3 pt-4 lg:hidden">
          <Sprout className="absolute top-0 left-1/2 w-8 -translate-x-1/2" />
          {facts.map((f, i) => (
            <Reveal as="li" key={f.key} variant="pop" delay={i * 60} className={i % 2 ? "translate-y-5" : ""}>
              <div className={`${f.shape} ${f.bg} flex min-h-[96px] flex-col items-center justify-center px-3 py-3 text-center`}>
                <span className="block text-2xl leading-none font-black text-forest">{t.about.facts[f.key].value}</span>
                <span className="mt-1 block text-[13px] leading-tight font-bold text-cocoa/80">{t.about.facts[f.key].label}</span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
      <Wave color="#FFF8E7" />
    </section>
  );
}
