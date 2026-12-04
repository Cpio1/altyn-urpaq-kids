"use client";

import { useState } from "react";
import { dayKeys, mealKeys, menuSubtitle, menuTitle, menuWeeks, type DayKey, type Dish } from "@/data/menu";
import { useLang } from "@/lib/i18n";
import { Reveal } from "../Reveal";
import { SectionTitle } from "../SectionTitle";
import { Sky, Wave } from "../Sky";
import { DinnerPlate, Fruits, MilkCookie, Mushroom, Porridge, Soup, RoundTree, Flower, Bunny, Leaf, Tulip, Butterfly } from "../decor/Forest";

/* Индивидуальный цвет каждого приёма пищи:
 * завтрак — солнечный жёлтый, витаминный — зелёный, обед — оранжевый, полдник — фиолетовый, ужин — голубой */
const MEALS = [
  { Icon: Porridge, head: "bg-sun", soft: "bg-[#FFF6CF]", dot: "#F2B200", pill: "bg-sun/70", shape: "blob-a" },
  { Icon: Fruits, head: "bg-leaf", soft: "bg-[#E4F5D8]", dot: "#479A2E", pill: "bg-moss", shape: "blob-c" },
  { Icon: Soup, head: "bg-peach", soft: "bg-[#FFE7D6]", dot: "#EE7A35", pill: "bg-peach/50", shape: "blob-e" },
  { Icon: MilkCookie, head: "bg-[#B18AE8]", soft: "bg-[#F0E7FC]", dot: "#8457CF", pill: "bg-lilac", shape: "blob-b" },
  { Icon: DinnerPlate, head: "bg-[#65C7F7]", soft: "bg-[#E1F3FD]", dot: "#2F95C8", pill: "bg-sky", shape: "blob-f" },
] as const;

// мягкие асимметричные скругления: «живые» формы, но текст у краёв не подрезается
const CARD_SHAPES = [
  "rounded-[2.2rem_3rem_2.4rem_3.4rem]",
  "rounded-[3rem_2.2rem_3.4rem_2.4rem]",
  "rounded-[2.4rem_3.4rem_2.2rem_3rem]",
  "rounded-[3.4rem_2.4rem_3rem_2.2rem]",
  "rounded-[2.6rem_3rem_3.4rem_2.2rem]",
];
const DAY_COLORS = ["bg-sun", "bg-moss", "bg-peach/80", "bg-lilac", "bg-sky"];
const DAY_SHAPES = ["blob-a", "blob-c", "blob-e", "blob-b", "blob-f"];

/** Переключатель дней: на телефоне — Пн…Пт, на планшете и десктопе — полные названия. */
function DayPicker({ day, setDay }: { day: DayKey; setDay: (d: DayKey) => void }) {
  const { t } = useLang();
  return (
    <div role="tablist" aria-label={t.nutrition.dayPicker} className="flex w-full max-w-md gap-1.5 sm:w-auto sm:max-w-none sm:gap-2">
      {dayKeys.map((d, i) => {
        const on = d === day;
        return (
          <button
            key={d}
            type="button"
            role="tab"
            id={`day-tab-${d}`}
            aria-selected={on}
            aria-controls="menu-panel"
            onClick={() => setDay(d)}
            className={`btn-bouncy ${DAY_SHAPES[i]} flex h-11 min-w-0 flex-1 items-center justify-center px-1 text-[15px] font-black transition-[background-color,color] sm:flex-none sm:px-4 lg:h-[clamp(2.4rem,5vh,2.9rem)] lg:text-[clamp(0.85rem,1.9vh,1rem)] ${
              on ? `${DAY_COLORS[i]} text-forest shadow-[0_8px_18px_-10px_rgba(47,90,42,.8)] ring-[3px] ring-white` : "bg-white/75 text-forest/65 hover:bg-white"
            }`}
          >
            <span className="sm:hidden">{t.nutrition.daysShort[i]}</span>
            <span className="hidden sm:inline">{t.nutrition.days[i]}</span>
          </button>
        );
      })}
    </div>
  );
}

function DishRow({ dish, i, dense = false }: { dish: Dish; i: number; dense?: boolean }) {
  const { lang, t } = useLang();
  const m = MEALS[i];
  return (
    <li className={`flex items-start gap-2 ${dense ? "py-[0.45vh]" : "py-1.5"}`}>
      <Leaf className={`mt-[0.2em] shrink-0 ${dense ? "h-[0.95em] w-[0.8em]" : "h-4 w-3.5"}`} color={m.dot} />
      <span className="min-w-0 flex-1 leading-snug font-bold text-cocoa">{dish.name[lang]}</span>
      {dish.portion && (
        <span title={t.nutrition.portion} className={`${m.pill} shrink-0 rounded-full px-2 py-[1px] text-[0.86em] leading-snug font-black whitespace-nowrap text-forest`}>
          {dish.portion}
        </span>
      )}
    </li>
  );
}

export function Nutrition() {
  const { t, lang } = useLang();
  const meals = t.nutrition.meals;
  const weeks = menuWeeks.filter((w) => w.visible);
  const [weekIdx, setWeekIdx] = useState(0);
  const week = weeks[Math.min(weekIdx, weeks.length - 1)];
  const [day, setDay] = useState<DayKey>("mon");
  const [meal, setMeal] = useState(0); // для телефона

  // по умолчанию — понедельник первой недели; неделя по календарю не переключается

  const menu = week.days[day];
  const dayIdx = dayKeys.indexOf(day);

  return (
    <section id="nutrition" aria-labelledby="nutrition-title" className="section section-screen bg-[#FFF0C6] py-14 lg:py-[3vh]">
      <Sky
        clouds={[
          { top: "5%", left: "6%", w: "70px", color: "#ffffff" },
          { top: "9%", left: "80%", w: "58px", color: "#FFB7AE", slow: true },
          { top: "90%", left: "56%", w: "50px", color: "#B0E2FB", hideMobile: true },
        ]}
      />
      <div aria-hidden className="bg-confetti pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden className="blob-c morph absolute -bottom-28 -left-16 -z-10 h-72 w-72 bg-moss/50" />
      <div aria-hidden className="blob-e morph absolute -top-20 -right-24 -z-10 h-64 w-64 bg-peach/25" />

      <div className="mx-auto w-full max-w-7xl px-4 lg:px-8">
        <SectionTitle id="nutrition-title" title={menuTitle[lang]} lead={menuSubtitle[lang]} accent="#FFD43B" />

        {/* неделя + дни */}
        <div className="mt-4 flex flex-col items-center gap-2.5 sm:flex-row sm:justify-center sm:gap-4 lg:mt-[2vh]">
          {weeks.length > 1 ? (
            <div role="group" aria-label={t.nutrition.weekPicker} className="flex gap-1 rounded-full bg-white/60 p-1 shadow-inner">
              {weeks.map((w, i) => {
                const on = i === weekIdx;
                return (
                  <button
                    key={w.number}
                    type="button"
                    onClick={() => setWeekIdx(i)}
                    aria-pressed={on}
                    className={`btn-bouncy ${i % 2 ? "blob-d" : "pebble"} inline-flex h-9 items-center gap-1.5 px-3.5 text-sm font-black whitespace-nowrap transition-colors lg:h-[clamp(2.1rem,4.4vh,2.5rem)] ${
                      on ? "bg-leaf-dark text-white shadow-[0_8px_16px_-10px_rgba(52,128,30,.9)]" : "text-forest/65 hover:bg-white"
                    }`}
                  >
                    {on && <Leaf className="h-4 w-3.5" color="#FFD43B" />}
                    {w.label[lang]}
                  </button>
                );
              })}
            </div>
          ) : (
            <span className="pebble inline-flex h-9 items-center gap-1.5 bg-leaf-dark px-4 text-sm font-black text-white shadow-[0_8px_16px_-10px_rgba(52,128,30,.9)] lg:h-[clamp(2.1rem,4.4vh,2.5rem)]">
              <Leaf className="h-4 w-3.5" color="#FFD43B" />
              {week.label[lang]}
            </span>
          )}
          <DayPicker day={day} setDay={setDay} />
        </div>

        <div id="menu-panel" role="tabpanel" aria-labelledby={`day-tab-${day}`}>
          {/* Десктоп и планшет: пять компактных «полянок» */}
          <ul className="relative mt-5 hidden gap-3 md:grid md:grid-cols-5 lg:mt-[2.4vh] lg:gap-[1.2vw]">
            <Butterfly className="arc-fly absolute -top-12 right-[8%] w-9" />
            <Bunny className="hop absolute -right-2 -bottom-5 z-10 w-10 lg:w-12" />
            <Flower className="sway absolute -bottom-4 left-[38%] z-10 w-6" color="#FF9854" />
            <Mushroom className="absolute -bottom-3 left-[2%] z-10 w-7" />
            {mealKeys.map((k, i) => {
              const m = MEALS[i];
              return (
                <Reveal as="li" key={k} variant="pop" delay={i * 80} className={i % 2 ? "lg:translate-y-[1.2vh]" : ""}>
                  <article key={`${week.number}-${day}`} className={`gal-in stitch ${CARD_SHAPES[i]} ${m.soft} flex h-full flex-col px-3 pt-3 pb-4 shadow-[0_16px_28px_-22px_rgba(91,62,42,.75)] ring-[3px] ring-white lg:px-[1vw] lg:pt-[1.4vh] lg:pb-[2vh]`} style={{ animationDelay: `${i * 50}ms`, ["--stitch" as string]: `${m.dot}55` }}>
                    <header className="flex items-center gap-2">
                      <span className={`${m.head} blob-b flex h-11 w-11 shrink-0 items-center justify-center shadow-sm lg:h-[clamp(2.6rem,6vh,3.4rem)] lg:w-[clamp(2.6rem,6vh,3.4rem)]`}>
                        <m.Icon className="w-[76%]" />
                      </span>
                      <h3 className="text-[15px] leading-tight font-black text-forest lg:text-[clamp(0.88rem,2vh,1.08rem)]">{meals[i]}</h3>
                    </header>
                    <ul className="mt-2 text-[13px] lg:mt-[1vh] lg:text-[clamp(0.74rem,1.62vh,0.9rem)]">
                      {menu[k].map((dish, j) => (
                        <DishRow key={j} dish={dish} i={i} dense />
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </ul>

          {/* Телефон: выбор приёма пищи и подробное меню */}
          <div className="mt-4 md:hidden">
            <div role="tablist" aria-label={t.nutrition.mealPicker} className="grid grid-cols-5 gap-1.5">
              {MEALS.map((m, i) => {
                const on = i === meal;
                return (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-label={meals[i]}
                    onClick={() => setMeal(i)}
                    className={`btn-bouncy ${m.shape} flex h-14 flex-col items-center justify-center transition-colors ${on ? `${m.head} shadow-[0_8px_16px_-10px_rgba(47,90,42,.9)] ring-[3px] ring-white` : "bg-white/70"}`}
                  >
                    <m.Icon className={`w-9 transition-transform ${on ? "scale-110" : "opacity-80"}`} />
                  </button>
                );
              })}
            </div>

            <article key={`${day}-${meal}-${week.number}`} className={`gal-in ${CARD_SHAPES[meal]} ${MEALS[meal].soft} relative mt-3 px-5 pt-4 pb-5 ring-[3px] ring-white`}>
              <Leaf className="sway absolute -top-3 right-8 h-7 w-6" color={MEALS[meal].dot} />
              <h3 className="flex items-baseline justify-between gap-2 text-lg leading-tight font-black text-forest">
                <span>{meals[meal]}</span>
                <span className="shrink-0 text-sm font-extrabold text-cocoa/60">{t.nutrition.days[dayIdx]}</span>
              </h3>
              <ul className="mt-1.5 text-[15px]">
                {menu[mealKeys[meal]].map((dish, j) => (
                  <DishRow key={j} dish={dish} i={meal} />
                ))}
              </ul>
            </article>
            <div aria-hidden className="mt-2 flex items-end justify-between px-2">
              <Mushroom className="w-7" />
              <Tulip className="sway-alt w-5" color="#B18AE8" />
              <RoundTree className="sway w-10" />
              <Flower className="sway w-6" color="#FF9854" />
              <Bunny className="hop w-9" />
            </div>
          </div>
        </div>
      </div>
      <Wave color="#E3F5EC" />
    </section>
  );
}
