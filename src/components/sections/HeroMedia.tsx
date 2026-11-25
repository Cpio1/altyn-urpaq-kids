"use client";

import { useEffect, useRef, useState } from "react";
import { hero } from "@/config/site";
import { asset } from "@/lib/asset";
import { useLang } from "@/lib/i18n";
import { SoundOffIcon, SoundOnIcon } from "../decor/Icons";
import { RoundTree, PineTree, Cloud } from "../decor/Forest";

/** Органическая маска для фото главного экрана. */
function BlobClip() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <defs>
        <clipPath id="hero-blob" clipPathUnits="objectBoundingBox">
          <path d="M.52.02C.69.0.86.07.94.22c.08.15.07.3.04.45-.03.16-.1.29-.23.38C.62.99.45 1.01.3.95.15.89.05.78.02.62-.01.46.02.31.11.19.2.08.35.04.52.02z" />
        </clipPath>
      </defs>
    </svg>
  );
}

/** Иллюстрация-заглушка, если фото ещё не загружено в public/. */
function HeroFallback({ label }: { label: string }) {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-sky via-[#E8F4DE] to-moss">
      <Cloud className="drift absolute top-[14%] left-[12%] w-[26%]" />
      <Cloud className="drift-slow absolute top-[30%] left-[52%] w-[16%]" color="#FFF3DC" />
      <svg aria-hidden viewBox="0 0 300 200" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-[62%] w-full">
        <path d="M0 120c50-20 100-22 150-8s100 12 150-6v94H0z" fill="#80BB69" />
        {/* домик садика */}
        <path d="M110 70l40-30 40 30v62h-80z" fill="#FFF9ED" />
        <path d="M100 76l50-40 50 40" stroke="#EFA47F" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="140" y="98" width="20" height="34" rx="10" fill="#F6CC55" />
        <circle cx="126" cy="92" r="8" fill="#CFE9F5" />
        <circle cx="174" cy="92" r="8" fill="#CFE9F5" />
        <circle cx="150" cy="66" r="6" fill="#F6CC55" />
        <path d="M0 150c60-16 120-14 160-4s100 10 140-2v56H0z" fill="#5A9A47" />
      </svg>
      <RoundTree className="sway absolute bottom-[14%] left-[8%] w-[18%]" />
      <PineTree className="sway-alt absolute right-[8%] bottom-[14%] w-[13%]" />
      <span className="absolute bottom-[7%] left-1/2 -translate-x-1/2 rounded-full bg-cream/90 px-3 py-1 text-center text-xs font-bold whitespace-nowrap text-forest/80 lg:text-sm">
        {label}
      </span>
    </div>
  );
}

export function HeroMedia() {
  const { t } = useLang();
  const imgRef = useRef<HTMLImageElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [imgOk, setImgOk] = useState(true);
  const [videoOk, setVideoOk] = useState(Boolean(hero.video));
  const [muted, setMuted] = useState(true);

  // изображение могло не загрузиться ещё до гидратации — проверяем вручную
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setImgOk(false);
  }, []);

  // Автовоспроизведение: сначала пробуем со звуком, браузер обычно запрещает —
  // тогда играем без звука, а звук включается кнопкой (жест пользователя).
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !hero.video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    v.muted = false;
    v.play()
      .then(() => setMuted(false))
      .catch(() => {
        v.muted = true;
        setMuted(true);
        v.play().catch(() => {});
      });
  }, []);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    const next = !v.muted;
    v.muted = next;
    setMuted(next);
    if (!next) {
      v.volume = 1;
      v.play().catch(() => {});
    }
  };

  const showVideo = Boolean(hero.video) && videoOk;

  return (
    <div className="relative mx-auto aspect-[1.08] w-[min(74vw,360px)] lg:w-auto lg:h-[min(64vh,560px)] lg:max-w-full">
      <BlobClip />
      {/* цветная «тень»-рамка */}
      <div aria-hidden className="blob-a morph absolute -inset-[4%] translate-x-[3%] translate-y-[3%] bg-sun/70" />
      <div aria-hidden className="blob-c morph absolute -inset-[2%] -translate-x-[2%] bg-moss" />

      <div className="absolute inset-0 overflow-hidden bg-moss" style={{ clipPath: "url(#hero-blob)" }}>
        {!imgOk && !showVideo && <HeroFallback label={t.hero.photoSoon} />}
        {imgOk && !showVideo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={imgRef}
            src={asset(hero.image)}
            alt={t.hero.photoAlt}
            onError={() => setImgOk(false)}
            className="h-full w-full object-cover"
            fetchPriority="high"
            decoding="async"
          />
        )}
        {showVideo && hero.video && (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src={asset(hero.video)}
            poster={imgOk ? asset(hero.videoPoster) : undefined}
            playsInline
            loop
            muted
            preload="metadata"
            onError={() => setVideoOk(false)}
            aria-label={t.hero.photoAlt}
          />
        )}
      </div>

      {showVideo && (
        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={!muted}
          aria-label={muted ? t.ui.soundOn : t.ui.soundOff}
          className="btn-bouncy blob-b absolute right-[6%] bottom-[8%] z-10 flex h-12 items-center gap-2 bg-cream/95 px-3.5 text-sm font-extrabold text-forest shadow-lg lg:h-12"
        >
          {muted ? <SoundOffIcon className="h-5 w-5" /> : <SoundOnIcon className="h-5 w-5" />}
          <span className="hidden sm:inline">{muted ? t.ui.soundOn : t.ui.soundOff}</span>
        </button>
      )}
    </div>
  );
}
