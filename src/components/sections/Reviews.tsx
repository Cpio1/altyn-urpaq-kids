"use client";

import { useCallback, useEffect, useState } from "react";
import { reviews, reviewsInstagramUrl } from "@/config/reviews";
import { site } from "@/config/site";
import { asset } from "@/lib/asset";
import { useLang } from "@/lib/i18n";
import { useSwipe } from "../Modal";
import { Reveal } from "../Reveal";
import { SectionTitle } from "../SectionTitle";
import { Sky, Wave } from "../Sky";
import { ChevronIcon, ExternalIcon, InstagramIcon } from "../decor/Icons";
import { Flower, Leaf, Tulip, Ladybug, Butterfly, Sprout } from "../decor/Forest";

const AUTO_MS = 6500;

function Heart({ className, color = "#F2654A" }: { className?: string; color?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 22" className={className}>
      <path d="M12 21s-9-5.6-9-12A5 5 0 0112 6a5 5 0 019 3c0 6.4-9 12-9 12z" fill={color} />
      <ellipse cx="7.5" cy="8" rx="1.8" ry="1.2" fill="#fff" opacity=".5" transform="rotate(-30 7.5 8)" />
    </svg>
  );
}

/** Декоративные «лесные» кавычки. */
function Quote({ className, color = "#FFD43B", flip = false }: { className?: string; color?: string; flip?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 60 48" className={className} style={flip ? { transform: "scale(-1,-1)" } : undefined}>
      <path d="M4 44V28C4 14 11 6 24 3l2 6c-7 3-10 8-10 14h10v21zM34 44V28c0-14 7-22 20-25l2 6c-7 3-10 8-10 14h10v21z" fill={color} />
    </svg>
  );
}

function Stars({ n, label }: { n: number; label: string }) {
  return (
    <span role="img" aria-label={label} className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill={i < n ? "#FFD43B" : "#E9DFC8"}>
          <path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.2 6.1 20.5l1.3-6.6L2.5 9.3l6.6-.8z" />
        </svg>
      ))}
    </span>
  );
}

/** Карусель настоящих отзывов — появляется, только когда они добавлены в src/config/reviews.ts. */
function ReviewCarousel() {
  const { t, lang } = useLang();
  const r = t.reviews;
  const n = reviews.length;
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const step = useCallback((d: number) => setI((x) => (x + d + n) % n), [n]);
  useEffect(() => {
    if (n < 2 || hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((x) => (x + 1) % n), AUTO_MS);
    return () => window.clearInterval(id);
  }, [n, hold, i]);
  const swipe = useSwipe(
    () => step(1),
    () => step(-1),
  );
  const rev = reviews[i];
  const text = rev.text[lang] ?? rev.text.ru ?? rev.text.kz ?? "";

  return (
    <div
      aria-roledescription="carousel"
      aria-label={r.title}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
      className="relative"
      {...swipe}
    >
      <figure key={i} aria-roledescription="slide" aria-label={`${r.review} ${i + 1} / ${n}`} className="gal-in blob-f relative bg-white px-6 pt-8 pb-6 shadow-[0_20px_40px_-28px_rgba(91,62,42,.7)] sm:px-10">
        <Quote className="absolute -top-4 left-6 w-12" color="#FF9854" />
        <blockquote className="text-[15px] leading-relaxed font-semibold text-cocoa/90 sm:text-base">{text}</blockquote>
        <figcaption className="mt-4 flex items-center gap-3">
          {rev.photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={asset(rev.photo)} alt="" loading="lazy" decoding="async" className="blob-b h-12 w-12 shrink-0 bg-moss object-cover" />
          )}
          <span className="min-w-0">
            <span className="block font-black text-forest">{rev.name}</span>
            {rev.rating && <Stars n={rev.rating} label={`${r.rating}: ${rev.rating} ${r.of}`} />}
          </span>
        </figcaption>
      </figure>
      {n > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3">
          <button type="button" onClick={() => step(-1)} aria-label={r.prev} className="btn-bouncy blob-b flex h-10 w-10 items-center justify-center bg-white text-forest shadow-sm">
            <ChevronIcon dir="left" className="h-5 w-5" />
          </button>
          <div className="flex gap-1.5">
            {reviews.map((_, k) => (
              <button
                key={k}
                type="button"
                onClick={() => setI(k)}
                aria-label={`${r.review} ${k + 1}`}
                aria-current={k === i}
                className={`h-3 rounded-full transition-all duration-500 ${k === i ? "w-8 bg-peach" : "w-3 bg-rose hover:bg-peach/60"}`}
              />
            ))}
          </div>
          <button type="button" onClick={() => step(1)} aria-label={r.next} className="btn-bouncy blob-d flex h-10 w-10 items-center justify-center bg-peach text-white shadow-sm">
            <ChevronIcon className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}

/** Красивая карточка-приглашение со ссылкой на отзывы в актуальных историях Instagram. */
function InstagramCard() {
  const { t } = useLang();
  const r = t.reviews;
  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <div aria-hidden className="absolute -inset-[3%] translate-x-[2%] translate-y-[5%] rounded-[3rem_5rem_3.4rem_5.4rem] bg-gradient-to-br from-[#FFD6A8] via-rose to-[#E3C9F7]" />
      <div className="relative rounded-[2.4rem_4rem_2.8rem_4.4rem] bg-white/95 px-6 pt-10 pb-8 text-center shadow-[0_22px_44px_-30px_rgba(91,62,42,.8)] sm:px-12 lg:pt-[5vh] lg:pb-[4.4vh]">
        <Quote className="absolute top-3 left-5 w-11 sm:left-8 sm:w-14" color="#FFD43B" />
        <Quote className="absolute right-5 bottom-4 w-9 sm:right-8 sm:w-12" color="#A3DA86" flip />
        <Heart className="bob absolute top-4 right-8 w-6 sm:right-12" />
        <Heart className="bob-late absolute top-12 right-16 w-4 sm:right-24" color="#FF9854" />
        <Heart className="bob absolute bottom-6 left-10 w-5" color="#B18AE8" />

        {/* аватарка Instagram в лесной «рамке» */}
        <a
          href={site.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Instagram @${site.instagram.handle}`}
          className="group relative mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-[3px] lg:h-[clamp(3.5rem,8vh,4.5rem)] lg:w-[clamp(3.5rem,8vh,4.5rem)]"
        >
          <span className="flex h-full w-full items-center justify-center rounded-full bg-white transition-transform duration-500 group-hover:rotate-12">
            <InstagramIcon className="h-8 w-8 text-[#DD2A7B]" />
          </span>
        </a>
        <p className="text-xs font-extrabold tracking-wide text-cocoa/60">@{site.instagram.handle}</p>
        <h3 className="mt-1 text-xl leading-tight font-black text-forest sm:text-2xl lg:text-[clamp(1.2rem,3vh,1.7rem)]">{r.instaTitle}</h3>
        <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed font-semibold text-cocoa/80 lg:text-[clamp(0.88rem,2vh,1.05rem)]">{r.instaText}</p>

        <a
          href={reviewsInstagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="wiggle-on-hover btn-bouncy blob-d relative mt-5 inline-flex min-h-14 items-center justify-center gap-2.5 bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] px-6 py-3 text-base font-black text-white shadow-[0_14px_28px_-12px_rgba(221,42,123,.85)] lg:mt-[2.6vh]"
        >
          <span className="wiggle-target">
            <InstagramIcon className="h-6 w-6" />
          </span>
          {r.instaButton}
          <ExternalIcon className="h-4 w-4 opacity-80" />
          <span className="sr-only">({r.newTab})</span>
        </a>
      </div>
      <Flower className="sway absolute -bottom-4 -left-2 w-8" color="#FF9854" center="#FFD43B" />
      <Tulip className="sway-alt absolute -bottom-3 left-8 w-5" color="#F2654A" />
      <Leaf className="sway absolute -top-3 right-[18%] w-6" color="#65B849" />
      <Ladybug className="bob absolute top-[44%] -right-3 w-7" />
      <Sprout className="sway absolute -right-1 -bottom-4 w-9" />
    </div>
  );
}

export function Reviews() {
  const { t } = useLang();
  const hasReviews = reviews.length > 0;

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="section bg-[#FFEEF0] py-14 lg:py-[6vh]">
      <Sky
        clouds={[
          { top: "8%", left: "5%", w: "60px", color: "#ffffff" },
          { top: "14%", left: "84%", w: "56px", color: "#FFDFAE", slow: true },
          { top: "80%", left: "12%", w: "48px", color: "#D9C6F6", hideMobile: true },
        ]}
      />
      <div aria-hidden className="bg-hearts pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden className="blob-e morph absolute -top-16 -right-16 -z-10 h-60 w-60 bg-rose/60" />
      <div aria-hidden className="blob-b morph absolute -bottom-20 -left-16 -z-10 h-56 w-56 bg-moss/50" />
      <Butterfly className="arc-fly absolute top-[18%] left-[8%] hidden w-11 lg:block" />
      <Heart className="bob-late absolute top-[30%] right-[10%] hidden w-7 lg:block" color="#FF9854" />

      <div className="mx-auto w-full max-w-6xl px-4 lg:px-8">
        <SectionTitle id="reviews-title" title={t.reviews.title} lead={t.reviews.lead} accent="#F2654A" />
        <div className={`mt-8 lg:mt-[4vh] ${hasReviews ? "grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]" : ""}`}>
          {hasReviews && (
            <Reveal variant="left">
              <ReviewCarousel />
            </Reveal>
          )}
          <Reveal variant="pop" delay={100}>
            <InstagramCard />
          </Reveal>
        </div>
      </div>
      <Wave color="#E6F6D6" />
    </section>
  );
}
