"use client";

import { useEffect, useRef, useState } from "react";
import { hero } from "@/config/site";
import { asset } from "@/lib/asset";
import { useLang } from "@/lib/i18n";
import { SoundOffIcon, SoundOnIcon } from "../decor/Icons";

/**
 * Асимметричная органическая маска для фото главного экрана.
 * Края волнистые, но без глубоких «вырезов» — лица детей по краям кадра не срезаются.
 */
function BlobClip() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <defs>
        <clipPath id="hero-blob" clipPathUnits="objectBoundingBox">
          <path d="M.47.01C.63-.01.8.03.91.13c.1.1.09.24.07.37-.02.13.04.25.01.38-.03.1-.12.12-.24.11C.63.98.52 1.01.4.99.26.97.12.96.05.86-.02.76.02.63.01.5 0 .37-.02.23.06.13.15.03.32.03.47.01z" />
        </clipPath>
      </defs>
    </svg>
  );
}

export function HeroMedia() {
  const { t } = useLang();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoOk, setVideoOk] = useState(Boolean(hero.video));
  const [muted, setMuted] = useState(true);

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
    // Пропорции близки к исходному фото 3:4, поэтому кадр почти не обрезается:
    // телефон — 0.86 (чуть шире, чтобы экран не был слишком высоким), десктоп — 0.8.
    // Ширина на десктопе считается от высоты экрана, но не больше 40% ширины окна —
    // так пропорции рамки сохраняются и на узких ноутбуках.
    <div className="relative mx-auto aspect-[0.86] w-[min(72vw,330px)] lg:aspect-[0.8] lg:w-[min(40vw,calc(min(72svh,640px)*0.8))]">
      <BlobClip />
      {/* пунктирная «орбита» вокруг фото */}
      <svg aria-hidden viewBox="0 0 100 100" className="spin-slow pointer-events-none absolute -inset-[9%] h-[118%] w-[118%]">
        <ellipse cx="50" cy="50" rx="47" ry="46" fill="none" stroke="#65B849" strokeOpacity=".45" strokeWidth=".7" strokeDasharray="1.5 3.2" strokeLinecap="round" />
        <circle cx="50" cy="3.6" r="1.6" fill="#FF9854" />
        <circle cx="96.6" cy="56" r="1.3" fill="#B18AE8" />
        <circle cx="10" cy="80" r="1.4" fill="#65C7F7" />
      </svg>
      {/* цветные «тени»-рамки */}
      <div aria-hidden className="blob-a morph absolute -inset-[4%] translate-x-[3%] translate-y-[3%] bg-sun/70" />
      <div aria-hidden className="blob-c morph absolute -inset-[2%] -translate-x-[2%] bg-moss" />

      <div className="absolute inset-0 overflow-hidden bg-moss" style={{ clipPath: "url(#hero-blob)" }}>
        {showVideo && hero.video ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src={asset(hero.video)}
            poster={asset(hero.videoPoster)}
            playsInline
            loop
            muted
            preload="metadata"
            onError={() => setVideoOk(false)}
            aria-label={t.hero.photoAlt}
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={asset(hero.image)}
            srcSet={`${asset(hero.imageSmall)} 600w, ${asset(hero.image)} ${hero.imageWidth}w`}
            sizes="(min-width: 1024px) 520px, 80vw"
            width={hero.imageWidth}
            height={Math.round((hero.imageWidth * 4) / 3)}
            alt={t.hero.photoAlt}
            // кадр смещён вниз: сверху стена с плакатами, внизу — дети за столами
            className="h-full w-full object-cover object-[50%_62%] lg:object-[50%_58%]"
            fetchPriority="high"
            decoding="async"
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
