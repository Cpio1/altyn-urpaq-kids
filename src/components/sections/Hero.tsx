"use client";

import { site } from "@/config/site";
import { useLang } from "@/lib/i18n";
import { Sky } from "../Sky";
import { Bunny, Butterfly, Flower, Grass, Leaf, Mushroom, PineTree, RoundTree, Sun, Tulip, Ladybug, Bird, Sprout } from "../decor/Forest";
import { ClockIcon, PhoneIcon, WhatsAppIcon } from "../decor/Icons";
import { HeroMedia } from "./HeroMedia";
import { EnrollButton } from "../Enroll";
import { Reveal } from "../Reveal";

const letterColors = ["#2F5A2A", "#479A2E", "#EE7A35", "#C98A1A", "#479A2E"];

function Title() {
  const words = site.name.split(" ");
  return (
    <h1 className="title-xl font-black tracking-tight" aria-label={site.name}>
      {words.map((w, wi) => (
        <span key={wi} aria-hidden className="mr-[0.22em] inline-block whitespace-nowrap last:mr-0">
          {w.split("").map((ch, i) => (
            <span
              key={i}
              className="hero-letter inline-block"
              style={{
                color: letterColors[(i + wi * 2) % letterColors.length],
                rotate: `${((i + wi) % 3) - 1}deg`,
                translate: `0 ${(i % 2) * 2}px`,
                textShadow: "0 3px 0 rgba(255,255,255,.9)",
              }}
            >
              {ch}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

export function Hero() {
  const { t } = useLang();

  return (
    <section id="top" className="section bg-gradient-to-b from-[#D8F1FD] via-cream to-[#E6F6D6] pt-[var(--header-h)] lg:min-h-[100svh]">
      <Sky
        clouds={[
          { top: "12%", left: "4%", w: "86px", color: "#ffffff" },
          { top: "8%", left: "46%", w: "64px", color: "#FFDFAE", slow: true, hideMobile: true },
          { top: "58%", left: "38%", w: "54px", color: "#D9C6F6", hideMobile: true },
          { top: "20%", left: "72%", w: "70px", color: "#FFB7AE", slow: true, hideMobile: true },
          { top: "78%", left: "8%", w: "60px", color: "#B0E2FB", slow: true, hideMobile: true },
        ]}
      />
      <div aria-hidden className="dots pointer-events-none absolute inset-0 -z-10 opacity-60" />
      <div aria-hidden className="blob-d morph absolute -top-24 -left-24 -z-10 h-72 w-72 bg-moss/50 lg:h-[26rem] lg:w-[26rem]" />
      <div aria-hidden className="blob-e morph absolute -right-20 bottom-10 -z-10 h-56 w-56 bg-peach/30 lg:h-80 lg:w-80" />

      <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 pt-5 pb-14 lg:h-[calc(100svh-var(--header-h))] lg:px-8 lg:py-[3vh]">
        <div className="hero-grid w-full">
          {/* Заголовок */}
          <Reveal className="hero-head text-center lg:text-left" variant="left">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-extrabold tracking-wide text-forest/80 shadow-sm lg:text-sm">
              <Leaf className="h-4 w-3.5" /> {site.legalName}
            </p>
            <p className="mt-2 text-base font-extrabold text-peach-dark lg:mt-[1.6vh] lg:text-[clamp(1rem,2.6vh,1.5rem)]">{t.hero.kicker}</p>
            <Title />
            <p className="lead mx-auto mt-2 max-w-md font-semibold text-cocoa/85 lg:mx-0 lg:mt-[1.6vh] lg:max-w-lg lg:text-[clamp(1rem,2.5vh,1.35rem)]">
              {t.hero.slogan}
            </p>
          </Reveal>

          {/* Фото */}
          <div className="hero-photo relative flex items-center justify-center">
            <Reveal variant="pop" delay={150} className="relative">
              <HeroMedia />
              {/* лесные элементы вокруг фото — небольшие и не перекрывают центр */}
              <Sun className="absolute -top-[6%] -right-[2%] w-[19%] max-w-[92px]" />
              <RoundTree className="sway absolute -bottom-[4%] -left-[9%] w-[22%] max-w-[110px]" />
              <PineTree className="sway-alt absolute -right-[7%] bottom-[2%] w-[13%] max-w-[64px]" />
              <Bunny className="hop absolute -bottom-[3%] left-[14%] w-[13%] max-w-[64px]" />
              <Mushroom className="absolute right-[10%] -bottom-[4%] w-[10%] max-w-[46px]" />
              <Flower className="sway absolute bottom-[-6%] left-[32%] w-[7%] max-w-[34px]" />
              <Tulip className="sway-alt absolute right-[22%] bottom-[-6%] w-[6%] max-w-[28px]" color="#FF9854" />
              <Butterfly className="arc-fly absolute top-[6%] -left-[4%] w-[11%] max-w-[50px]" />
              <Leaf className="sway absolute top-[30%] -right-[5%] w-[6%] max-w-[26px]" color="#A3DA86" />
              <Leaf className="sway-alt absolute top-[2%] left-[28%] w-[5%] max-w-[22px] rotate-45" color="#FFD43B" />
              <Ladybug className="bob absolute top-[48%] -left-[5%] w-[6%] max-w-[26px]" />
            </Reveal>
          </div>

          {/* Инфо и кнопки */}
          <Reveal className="hero-info" delay={250}>
            <div className="mx-auto flex max-w-md flex-wrap items-stretch justify-center gap-2.5 lg:mx-0 lg:max-w-none lg:justify-start lg:gap-3">
              <div className="pebble flex items-center gap-2.5 bg-sun/80 px-4 py-2 lg:px-5 lg:py-[1.2vh]">
                <span className="blob-b flex h-9 w-9 items-center justify-center bg-white/80 text-forest lg:h-10 lg:w-10">
                  <Sprout className="h-6 w-6" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[11px] font-bold tracking-wide text-cocoa/70 uppercase lg:text-xs">{t.hero.ageLabel}</span>
                  <span className="block text-base font-black text-forest lg:text-lg">{t.hero.ageValue}</span>
                </span>
              </div>
              <div className="blob-f flex items-center gap-2.5 bg-moss px-4 py-2 lg:px-5 lg:py-[1.2vh]">
                <span className="blob-c flex h-9 w-9 items-center justify-center bg-white/80 text-forest lg:h-10 lg:w-10">
                  <ClockIcon className="h-5 w-5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[11px] font-bold tracking-wide text-cocoa/70 uppercase lg:text-xs">{t.hero.hoursLabel}</span>
                  <span className="block text-base font-black text-forest lg:text-lg">{site.hours}</span>
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 lg:mt-[2.6vh] lg:justify-start">
              <EnrollButton className="h-13 w-full text-base sm:w-auto lg:h-14 lg:text-lg" />
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-bouncy pulse-ring blob-d relative inline-flex h-13 items-center gap-2.5 bg-leaf-dark px-6 text-base font-black text-white shadow-[0_10px_24px_-10px_rgba(52,128,30,.9)] hover:bg-leaf-deep lg:h-14 lg:px-7 lg:text-lg"
              >
                <WhatsAppIcon className="h-6 w-6" />
                {t.hero.whatsapp}
              </a>
              <a
                href={site.phone.href}
                className="btn-bouncy blob-b inline-flex h-13 items-center gap-2 bg-white px-5 text-base font-extrabold text-forest shadow-sm ring-2 ring-peach/60 hover:bg-peach/15 lg:h-14"
              >
                <PhoneIcon className="h-5 w-5 text-peach-dark" />
                <span className="whitespace-nowrap">{site.phone.display}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* трава и птичка */}
      <Bird className="arc-fly absolute top-[16%] left-[40%] hidden w-10 lg:block" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between px-2">
        {Array.from({ length: 10 }).map((_, i) => (
          <Grass key={i} className={`h-5 w-10 lg:h-7 lg:w-14 ${i % 2 ? "sway" : "sway-alt"} ${i > 5 ? "hidden sm:block" : ""}`} color={i % 3 ? "#65B849" : "#A3DA86"} />
        ))}
      </div>
    </section>
  );
}
