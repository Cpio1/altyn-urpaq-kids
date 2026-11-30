"use client";

import { useLang } from "@/lib/i18n";
import { Reveal } from "../Reveal";
import { SectionTitle } from "../SectionTitle";
import { Sky, Wave } from "../Sky";
import { DinnerPlate, Fruits, MilkCookie, Mushroom, Porridge, Soup, PineTree, RoundTree, Flower, Bunny, Hedgehog, Grass, Leaf } from "../decor/Forest";

const icons = [Porridge, Fruits, Soup, MilkCookie, DinnerPlate];
const bgs = ["bg-sky", "bg-moss", "bg-sun/80", "bg-rose", "bg-lilac"];
const shapes = ["blob-a", "blob-c", "blob-e", "blob-b", "blob-f"];
const ring = ["ring-[#65C7F7]", "ring-leaf", "ring-sun-dark", "ring-peach", "ring-[#B18AE8]"];

// Горизонтальная тропинка: точки (x, y) в системе 1000×300
const H_POINTS = [
  [100, 90],
  [300, 210],
  [500, 90],
  [700, 210],
  [900, 90],
];
const H_PATH = "M0 200C50 200 50 90 100 90C200 90 200 210 300 210C400 210 400 90 500 90C600 90 600 210 700 210C800 210 800 90 900 90C950 90 950 160 1000 160";

// Вертикальная тропинка для мобильных: система 300×1000
const V_POINTS = [
  [90, 100],
  [210, 300],
  [90, 500],
  [210, 700],
  [90, 900],
];
const V_PATH = "M150 0C150 50 90 50 90 100C90 200 210 200 210 300C210 400 90 400 90 500C90 600 210 600 210 700C210 800 90 800 90 900C90 950 150 950 150 1000";

function Trail({ d, vertical = false }: { d: string; vertical?: boolean }) {
  return (
    <svg aria-hidden viewBox={vertical ? "0 0 300 1000" : "0 0 1000 300"} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
      <path d={d} stroke="#A3DA86" strokeWidth={vertical ? 58 : 64} fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path d={d} stroke="#F5E2BA" strokeWidth={vertical ? 44 : 48} fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path d={d} className="path-dash" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function MealStop({ i, name, compact = false }: { i: number; name: string; compact?: boolean }) {
  const Icon = icons[i];
  return (
    <div className="wiggle-on-hover group flex flex-col items-center">
      <div
        className={`${shapes[i]} ${bgs[i]} ${ring[i]} relative flex items-center justify-center ring-4 ring-offset-4 ring-offset-[#F5E2BA] transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-translate-y-2 group-hover:scale-105 ${
          compact ? "h-[76px] w-[76px]" : "h-[clamp(78px,15vh,124px)] w-[clamp(78px,15vh,124px)]"
        }`}
      >
        <Icon className="wiggle-target w-[70%]" />
        <span className="blob-b absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center bg-white text-sm font-black text-forest shadow">{i + 1}</span>
      </div>
    </div>
  );
}

export function Nutrition() {
  const { t } = useLang();
  const meals = t.nutrition.meals;

  return (
    <section id="nutrition" aria-labelledby="nutrition-title" className="section section-screen bg-[#FFF0C6] py-14 lg:py-[4vh]">
      <Sky
        clouds={[
          { top: "6%", left: "8%", w: "70px", color: "#ffffff" },
          { top: "12%", left: "76%", w: "58px", color: "#FFB7AE", slow: true },
          { top: "86%", left: "60%", w: "50px", color: "#B0E2FB", hideMobile: true },
        ]}
      />
      <div aria-hidden className="blob-c morph absolute -bottom-28 -left-16 -z-10 h-72 w-72 bg-moss/50" />
      <div className="mx-auto w-full max-w-7xl px-4 lg:px-8">
        <SectionTitle id="nutrition-title" title={t.nutrition.title} lead={t.nutrition.lead} accent="#FFD43B" />

        {/* Десктоп: горизонтальная лесная тропинка */}
        <div className="relative mx-auto mt-[2vh] hidden h-[min(52vh,440px)] w-full max-w-6xl lg:block">
          <Trail d={H_PATH} />
          {/* декор вдоль тропинки */}
          <PineTree className="sway absolute top-[56%] left-[1%] w-[3.4%]" />
          <RoundTree className="sway-alt absolute top-[-4%] left-[18%] w-[5%]" />
          <Mushroom className="absolute top-[22%] left-[37%] w-[3%]" />
          <Flower className="sway absolute top-[74%] left-[46%] w-[2.4%]" color="#FF9854" />
          <Bunny className="hop absolute top-[2%] left-[58%] w-[3.4%]" />
          <PineTree className="sway absolute top-[-2%] left-[78%] w-[3.4%]" color="#65B849" />
          <Hedgehog className="hop-late absolute top-[78%] left-[82%] w-[5%]" />
          <Grass className="absolute top-[84%] left-[16%] w-[4%]" />
          <Leaf className="sway absolute top-[64%] left-[60%] w-[1.8%]" color="#FFD43B" />
          <Mushroom className="absolute top-[82%] right-[1%] w-[2.6%]" color="#FFD43B" />

          {H_POINTS.map(([x, y], i) => (
            <Reveal
              key={i}
              variant="pop"
              delay={i * 110}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${x / 10}%`, top: `${(y / 300) * 100}%` }}
            >
              <div className="relative">
                <MealStop i={i} name={meals[i]} />
                <p
                  className={`absolute left-1/2 w-max max-w-[180px] -translate-x-1/2 rounded-full bg-white/90 px-3 py-1 text-center text-[clamp(0.85rem,2vh,1.05rem)] leading-tight font-extrabold text-forest shadow-sm ${
                    y < 150 ? "bottom-full mb-3" : "top-full mt-3"
                  }`}
                >
                  {meals[i]}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Мобильная версия: вертикальная тропинка-зигзаг */}
        <div className="relative mx-auto mt-6 h-[560px] w-full max-w-sm lg:hidden">
          <Trail d={V_PATH} vertical />
          <RoundTree className="sway absolute top-[14%] right-[2%] w-12" />
          <Mushroom className="absolute top-[52%] right-[6%] w-8" />
          <PineTree className="sway-alt absolute top-[34%] left-[2%] w-8" />
          <Flower className="sway absolute top-[74%] left-[6%] w-6" color="#FF9854" />
          {V_POINTS.map(([x, y], i) => {
            const left = x < 150;
            return (
              <Reveal
                key={i}
                variant="pop"
                delay={i * 80}
                className="absolute -translate-y-1/2"
                style={{ top: `${y / 10}%`, ...(left ? { left: `calc(${(x / 300) * 100}% - 38px)` } : { right: `calc(${100 - (x / 300) * 100}% - 38px)` }) }}
              >
                <div className={`flex items-center gap-3 ${left ? "" : "flex-row-reverse"}`}>
                  <MealStop i={i} name={meals[i]} compact />
                  <p className={`max-w-[150px] rounded-2xl bg-white/90 px-3 py-1.5 text-[15px] leading-tight font-extrabold text-forest shadow-sm ${left ? "text-left" : "text-right"}`}>
                    {meals[i]}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
      <Wave color="#FFEADB" />
    </section>
  );
}
