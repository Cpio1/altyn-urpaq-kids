"use client";

import type { ComponentType, CSSProperties } from "react";
import { schedule, type ScheduleIcon } from "@/config/schedule";
import { useLang } from "@/lib/i18n";
import { Reveal } from "../Reveal";
import { SectionTitle } from "../SectionTitle";
import { Sky, Wave } from "../Sky";
import { ClockIcon } from "../decor/Icons";
import {
  BookIcon,
  DinnerPlate,
  DoorIcon,
  ExerciseIcon,
  Fruits,
  HomeIcon,
  MilkCookie,
  MoonIcon,
  Porridge,
  Soup,
  ToysIcon,
  WalkIcon,
  Sun,
  RoundTree,
  PineTree,
  Mushroom,
  Flower,
  Squirrel,
  Butterfly,
  Grass,
  Leaf,
} from "../decor/Forest";

const ICONS: Record<ScheduleIcon, ComponentType<{ className?: string; style?: CSSProperties }>> = {
  door: DoorIcon,
  exercise: ExerciseIcon,
  porridge: Porridge,
  book: BookIcon,
  fruits: Fruits,
  walk: WalkIcon,
  soup: Soup,
  moon: MoonIcon,
  cookie: MilkCookie,
  toys: ToysIcon,
  plate: DinnerPlate,
  home: HomeIcon,
};
const BGS = ["bg-sun/80", "bg-sky", "bg-moss", "bg-lilac", "bg-rose", "bg-[#C9EDB4]", "bg-peach/70", "bg-[#CFC2F4]", "bg-sun/60", "bg-sky", "bg-rose", "bg-moss"];
const SHAPES = ["blob-a", "blob-c", "blob-e", "blob-b", "blob-f", "blob-d"];

type Pt = [number, number];

/** Плавная кривая через точки (Catmull-Rom → кубические Безье). */
function smoothPath(pts: Pt[]): string {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

/* ---------- Десктоп: тропинка-«змейка» в два ряда (1200×420) ---------- */
const N = schedule.length;
const PER_ROW = Math.ceil(N / 2);
const H_W = 1200;
const H_H = 420;
const H_PTS: Pt[] = schedule.map((_, i) => {
  const row = i < PER_ROW ? 0 : 1;
  const k = row === 0 ? i : N - 1 - i; // второй ряд идёт справа налево
  const x = 100 + k * ((H_W - 200) / (PER_ROW - 1));
  const y = (row === 0 ? 120 : 310) + (k % 2 ? 22 : -14);
  return [Math.round(x), y];
});
const H_PATH = smoothPath([[-30, 90], ...H_PTS.slice(0, PER_ROW), [H_W - 10, 215], ...H_PTS.slice(PER_ROW), [-30, 340]]);

/* ---------- Телефон: вертикальная извилистая тропинка ---------- */
const STEP = 74;
const V_W = 300;
const V_H = STEP * N + 30;
const V_PTS: Pt[] = schedule.map((_, i) => [i % 2 ? 222 : 78, 40 + i * STEP]);
const V_PATH = smoothPath([[150, 0], ...V_PTS, [150, V_H]]);

function Trail({ d, w, h }: { d: string; w: number; h: number }) {
  return (
    <svg aria-hidden viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
      <path d={d} stroke="#A3DA86" strokeWidth="46" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path d={d} stroke="#F5E2BA" strokeWidth="34" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path d={d} className="path-dash" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Stop({ i, size }: { i: number; size: string }) {
  const Icon = ICONS[schedule[i].icon];
  return (
    <div
      className={`wiggle-on-hover ${SHAPES[i % SHAPES.length]} ${BGS[i]} relative flex shrink-0 items-center justify-center shadow-[0_10px_20px_-14px_rgba(47,90,42,.9)] ring-4 ring-white transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-1.5 hover:scale-105 ${size}`}
    >
      <Icon className="wiggle-target w-[72%]" />
      <span className="blob-b absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center bg-white text-[12px] font-black text-forest shadow">{i + 1}</span>
    </div>
  );
}

function Label({ i, className = "" }: { i: number; className?: string }) {
  const { lang } = useLang();
  const item = schedule[i];
  return (
    <p className={`rounded-[1rem] bg-white/90 px-2.5 py-1 leading-tight font-extrabold text-forest shadow-sm ${className}`}>
      {item.time && (
        <span className="mb-0.5 flex items-center justify-center gap-1 text-[0.8em] font-black text-peach-dark">
          <ClockIcon className="h-3.5 w-3.5" />
          {item.time}
        </span>
      )}
      {item.title[lang]}
    </p>
  );
}

export function OurDay() {
  const { t } = useLang();
  const hasTimes = schedule.some((s) => s.time);

  return (
    <section id="day" aria-labelledby="day-title" className="section section-screen bg-[#E3F5EC] py-14 lg:py-[4vh]">
      <Sky
        clouds={[
          { top: "5%", left: "6%", w: "64px", color: "#ffffff" },
          { top: "10%", left: "82%", w: "58px", color: "#FFDFAE", slow: true },
          { top: "88%", left: "40%", w: "52px", color: "#D9C6F6", hideMobile: true },
        ]}
      />
      <div aria-hidden className="bg-stars pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden className="blob-e morph absolute -top-20 -right-20 -z-10 h-72 w-72 bg-sun/30" />
      <div aria-hidden className="blob-a morph absolute -bottom-24 -left-20 -z-10 h-64 w-64 bg-sky/50" />

      <div className="mx-auto w-full max-w-7xl px-4 lg:px-8">
        <SectionTitle id="day-title" title={t.day.title} lead={t.day.lead} accent="#65C7F7" />

        {/* Десктоп: извилистая тропинка в два ряда */}
        <ol className="relative mx-auto mt-[2vh] hidden h-[min(56vh,470px)] w-full max-w-6xl lg:block" aria-label={t.day.title}>
          <Trail d={H_PATH} w={H_W} h={H_H} />
          <Sun className="absolute top-[-4%] left-[0%] w-[4.5%]" />
          <PineTree className="sway absolute top-[38%] left-[2%] w-[2.6%]" />
          <RoundTree className="sway-alt absolute top-[40%] left-[46%] w-[3.6%]" />
          <Mushroom className="absolute top-[45%] left-[30%] w-[2.2%]" />
          <Flower className="sway absolute top-[44%] left-[64%] w-[1.8%]" color="#B18AE8" />
          <Squirrel className="hop-late absolute top-[39%] left-[78%] w-[3.6%]" />
          <Butterfly className="arc-fly absolute top-[-6%] left-[56%] w-[3%]" />
          <Grass className="absolute bottom-[-3%] left-[20%] w-[3.5%]" />
          <Leaf className="sway absolute bottom-[0%] left-[70%] w-[1.6%]" color="#FFD43B" />
          {H_PTS.map(([x, y], i) => {
            const top = i < PER_ROW;
            return (
              <Reveal
                as="li"
                key={schedule[i].key}
                variant="pop"
                delay={i * 60}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${(x / H_W) * 100}%`, top: `${(y / H_H) * 100}%` }}
              >
                <div className="relative">
                  <Stop i={i} size="h-[clamp(54px,9vh,80px)] w-[clamp(54px,9vh,80px)]" />
                  <div className={`absolute left-1/2 flex w-[150px] -translate-x-1/2 justify-center ${top ? "bottom-full mb-2.5" : "top-full mt-2.5"}`}>
                    <Label i={i} className="w-max max-w-[150px] text-center text-[clamp(0.78rem,1.8vh,0.95rem)]" />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>

        {/* Телефон и планшет: вертикальная тропинка */}
        <ol className="relative mx-auto mt-6 w-full max-w-sm lg:hidden" style={{ height: V_H }} aria-label={t.day.title}>
          <Trail d={V_PATH} w={V_W} h={V_H} />
          {V_PTS.map(([x, y], i) => {
            const left = x < V_W / 2;
            return (
              <Reveal
                as="li"
                key={schedule[i].key}
                variant="pop"
                delay={(i % 4) * 60}
                className="absolute -translate-y-1/2"
                style={{ top: y, ...(left ? { left: `calc(${(x / V_W) * 100}% - 30px)` } : { right: `calc(${100 - (x / V_W) * 100}% - 30px)` }) }}
              >
                <div className={`flex items-center gap-2.5 ${left ? "" : "flex-row-reverse"}`}>
                  <Stop i={i} size="h-[60px] w-[60px]" />
                  <Label i={i} className={`max-w-[150px] text-[14px] ${left ? "text-left" : "text-right"}`} />
                </div>
              </Reveal>
            );
          })}
        </ol>

        {!hasTimes && (
          <p className="mx-auto mt-4 flex w-max max-w-full items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-center text-[13px] font-bold text-cocoa/75 lg:mt-[1.4vh] lg:text-[clamp(0.78rem,1.7vh,0.92rem)]">
            <ClockIcon className="h-4 w-4 shrink-0 text-peach-dark" />
            {t.day.timeSoon}
          </p>
        )}
      </div>
      <Wave color="#FFEADB" />
    </section>
  );
}
