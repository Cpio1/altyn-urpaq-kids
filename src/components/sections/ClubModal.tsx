"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { clubMedia, type ClubKey } from "@/config/clubs";
import { asset } from "@/lib/asset";
import { useLang } from "@/lib/i18n";
import { Modal, useSwipe } from "../Modal";
import { ChevronIcon } from "../decor/Icons";
import { Leaf, Mushroom, Sprout } from "../decor/Forest";

const SLIDE_MS = 4000;

function PauseIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <rect x="6" y="5" width="4" height="14" rx="1.5" />
      <rect x="14" y="5" width="4" height="14" rx="1.5" />
    </svg>
  );
}
function PlayIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M8 5.5v13a1 1 0 001.5.9l10-6.5a1 1 0 000-1.7l-10-6.5A1 1 0 008 5.5z" />
    </svg>
  );
}

type Props = {
  club: ClubKey | null;
  onClose: () => void;
  Icon?: ComponentType<{ className?: string }>;
  accent?: string;
  bg?: string;
};

export function ClubModal({ club, onClose, Icon, accent = "#2F5A2A", bg = "from-[#D3EFBF] to-moss" }: Props) {
  const { t, lang } = useLang();
  const media = club ? clubMedia[club] : null;
  const item = club ? t.clubs.items[club] : null;
  const photos = media ? media.photos.map((p) => asset(`${media.folder}/${p}`)) : [];
  const videos = media ? media.videos.map((v) => asset(`${media.folder}/${v}`)) : [];
  const poster = media?.poster ? asset(`${media.folder}/${media.poster}`) : photos[0];

  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [videoOn, setVideoOn] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  // новое окно — слайд-шоу с начала
  useEffect(() => {
    setIdx(0);
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setVideoOn(false);
  }, [club]);

  const n = photos.length;
  const step = useCallback((d: number) => n > 1 && setIdx((i) => (i + d + n) % n), [n]);

  // автоматическая смена фото каждые 4 секунды; во время видео — пауза
  useEffect(() => {
    if (!club || !playing || videoOn || n < 2) return;
    const id = window.setInterval(() => setIdx((i) => (i + 1) % n), SLIDE_MS);
    return () => window.clearInterval(id);
  }, [club, playing, videoOn, n, idx]);

  const close = () => {
    videoRefs.current.forEach((v) => v?.pause());
    onClose();
  };

  const swipe = useSwipe(
    () => step(1),
    () => step(-1),
  );

  return (
    <Modal
      open={club !== null}
      onClose={close}
      label={item?.name ?? ""}
      size="max-w-4xl"
      onKey={(e) => {
        if ((e.target as HTMLElement)?.tagName === "VIDEO") return;
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      {item && media && (
        <div className="relative">
          {/* шапка окна */}
          <div className={`relative overflow-hidden bg-gradient-to-br ${bg} px-5 pt-14 pb-6 sm:px-9 sm:pt-9`}>
            <div aria-hidden className="blob-c morph pointer-events-none absolute -top-14 -right-10 h-40 w-40 bg-white/30" />
            <div className="relative flex flex-col items-center gap-3 text-center sm:flex-row sm:gap-5 sm:pr-12 sm:text-left">
              {Icon && (
                <span className="blob-b flex h-20 w-20 shrink-0 items-center justify-center bg-white/80 sm:h-24 sm:w-24">
                  <Icon className="w-[78%]" />
                </span>
              )}
              <div>
                <h2 className="text-[1.6rem] leading-tight font-black sm:text-3xl" style={{ color: accent }}>
                  {item.name}
                </h2>
                <p className="mt-1 text-[15px] leading-relaxed font-semibold text-cocoa/85 sm:text-base">{media.description[lang]}</p>
              </div>
            </div>
          </div>

          <div className="px-4 pt-5 pb-7 sm:px-8">
            {/* фото с занятий */}
            {n > 0 ? (
              <section aria-label={t.clubs.photos} aria-roledescription="carousel">
                <div className="relative overflow-hidden rounded-[2rem] bg-moss ring-4 ring-white" {...swipe}>
                  <div className="relative aspect-[4/3] max-h-[52dvh] w-full sm:aspect-[16/10]">
                    {/* размытая подложка — фото показывается целиком, без обрезки */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photos[idx]} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-70 blur-xl" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      key={idx}
                      src={photos[idx]}
                      alt={`${item.name} — ${t.ui.slide} ${idx + 1}/${n}`}
                      decoding="async"
                      className="lightbox-img relative h-full w-full object-contain"
                    />
                    {/* следующее фото подгружается заранее */}
                    {n > 1 && <link rel="preload" as="image" href={photos[(idx + 1) % n]} />}
                  </div>
                  {n > 1 && (
                    <>
                      <button type="button" onClick={() => step(-1)} aria-label={t.ui.prev} className="btn-bouncy blob-a absolute top-1/2 left-2.5 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-sun text-forest shadow-md sm:left-4 sm:h-12 sm:w-12">
                        <ChevronIcon dir="left" className="h-6 w-6" />
                      </button>
                      <button type="button" onClick={() => step(1)} aria-label={t.ui.next} className="btn-bouncy blob-c absolute top-1/2 right-2.5 flex h-11 w-11 -translate-y-1/2 items-center justify-center bg-sun text-forest shadow-md sm:right-4 sm:h-12 sm:w-12">
                        <ChevronIcon className="h-6 w-6" />
                      </button>
                    </>
                  )}
                </div>
                {n > 1 && (
                  <div className="mt-3 flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setPlaying((p) => !p)}
                      aria-pressed={playing && !videoOn}
                      aria-label={playing && !videoOn ? t.ui.pauseShow : t.ui.playShow}
                      className="btn-bouncy blob-b flex h-10 w-10 shrink-0 items-center justify-center bg-white text-forest shadow-sm"
                    >
                      {playing && !videoOn ? <PauseIcon className="h-4 w-4" /> : <PlayIcon className="h-4 w-4" />}
                    </button>
                    <div className="flex flex-wrap justify-center gap-1.5">
                      {photos.map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setIdx(i)}
                          aria-label={`${t.ui.slide} ${i + 1}`}
                          aria-current={i === idx}
                          className={`h-3 rounded-full transition-all duration-500 ${i === idx ? "w-8 bg-leaf" : "w-3 bg-moss hover:bg-leaf/60"}`}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </section>
            ) : (
              <div className="relative flex flex-col items-center gap-2 rounded-[2rem_3rem_2.2rem_3.2rem] bg-white/80 px-6 py-8 text-center">
                <div className="flex items-end gap-2">
                  <Sprout className="sway h-10 w-10" />
                  <Mushroom className="h-9 w-9" />
                  <Leaf className="sway-alt h-8 w-7" color="#FFD43B" />
                </div>
                <p className="text-lg font-black text-forest">{t.clubs.photosSoon}</p>
                <p className="max-w-md text-sm font-semibold text-cocoa/75">{t.clubs.photosSoonText}</p>
              </div>
            )}

            {/* видео с занятий: грузится только по нажатию (preload="none") */}
            {videos.length > 0 && (
              <section aria-label={t.clubs.video} className="mt-6">
                <h3 className="mb-2.5 text-center text-lg font-black text-forest sm:text-left">{t.clubs.video}</h3>
                <div className="grid gap-4">
                  {videos.map((src, i) => (
                    <video
                      key={src}
                      ref={(el) => {
                        videoRefs.current[i] = el;
                      }}
                      src={src}
                      poster={poster}
                      controls
                      playsInline
                      preload="none"
                      onPlay={() => {
                        setVideoOn(true);
                        setPlaying(false);
                      }}
                      onPause={() => setVideoOn(false)}
                      onEnded={() => setVideoOn(false)}
                      className="aspect-video max-h-[60dvh] w-full rounded-[2rem] bg-forest object-contain ring-4 ring-white"
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
