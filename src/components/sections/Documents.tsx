"use client";

import { documents, type DocProvider } from "@/config/site";
import { useLang } from "@/lib/i18n";
import { Reveal } from "../Reveal";
import { SectionTitle } from "../SectionTitle";
import { Sky, Wave } from "../Sky";
import { FileIcon, FolderIcon, Owl, Leaf, Mushroom, Sprout, Grass } from "../decor/Forest";
import { ExternalIcon } from "../decor/Icons";

const folderColors = ["#FFD43B", "#65B849", "#FF9854", "#65C7F7", "#B18AE8"];
const providerDot: Record<DocProvider, string> = {
  google: "#3E9A48",
  mailru: "#2D7FF9",
  yandex: "#F5B400",
  other: "#8D5F3C",
};

/** Пенёк с папками — иллюстрация раздела. */
function StumpScene({ className }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <svg aria-hidden viewBox="0 0 220 120" className="absolute inset-x-0 bottom-0 w-full">
        <ellipse cx="110" cy="112" rx="100" ry="8" fill="#65B849" opacity=".35" />
        <path d="M40 50h140v52c0 6-30 12-70 12S40 108 40 102z" fill="#A9774E" />
        <ellipse cx="110" cy="50" rx="70" ry="16" fill="#D9A77A" />
        <ellipse cx="110" cy="50" rx="48" ry="10" fill="none" stroke="#B9875A" strokeWidth="3" />
        <ellipse cx="110" cy="50" rx="26" ry="5" fill="none" stroke="#B9875A" strokeWidth="3" />
        <path d="M60 70v30M90 74v34M140 72v34M168 68v28" stroke="#8D5F3C" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <FolderIcon className="bob absolute bottom-[52%] left-[22%] w-[30%] -rotate-6" color="#65B849" />
      <FolderIcon className="bob-late absolute bottom-[56%] left-[44%] w-[32%] rotate-3" color="#FFD43B" />
      <FileIcon className="bob absolute bottom-[78%] left-[36%] w-[16%] -rotate-12" color="#FF9854" />
      <Owl className="bob-late absolute right-[2%] bottom-[34%] w-[20%]" />
      <Mushroom className="absolute bottom-0 left-[2%] w-[14%]" />
      <Sprout className="sway absolute right-[18%] bottom-0 w-[12%]" />
    </div>
  );
}

export function Documents() {
  const { t, lang } = useLang();
  const hasDocs = documents.length > 0;

  return (
    <section id="documents" aria-labelledby="documents-title" className="section bg-[#EEE4FC] py-14 lg:py-[6vh]">
      <Sky
        clouds={[
          { top: "10%", left: "6%", w: "58px", color: "#ffffff" },
          { top: "16%", left: "86%", w: "64px", color: "#FFDFAE", slow: true },
        ]}
      />
      <div aria-hidden className="bg-leaves pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden className="blob-d morph absolute -top-16 right-[30%] -z-10 h-56 w-56 bg-lilac/70" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-6 px-4 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-8">
        <Reveal variant="left" className="order-2 mx-auto w-full max-w-[180px] sm:max-w-[240px] lg:order-1 lg:max-w-[340px]">
          <StumpScene className="aspect-[1.2] w-full" />
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionTitle id="documents-title" title={t.documents.title} lead={t.documents.lead} align="responsive" accent="#B18AE8" />

          {hasDocs ? (
            <ul className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              {documents.map((d, i) => (
                <Reveal as="li" key={d.url} variant="pop" delay={i * 70}>
                  <a
                    href={d.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`wiggle-on-hover btn-bouncy flex items-center gap-3 bg-white py-2.5 pr-4 pl-2.5 shadow-[0_12px_24px_-18px_rgba(91,62,42,.7)] ${i % 3 === 0 ? "org-sm-1" : i % 3 === 1 ? "org-sm-2" : "org-sm-3"}`}
                  >
                    <FolderIcon className="wiggle-target w-12 shrink-0" color={folderColors[i % folderColors.length]} />
                    <span className="min-w-0 text-left">
                      <span className="block font-extrabold text-forest">{d.title[lang]}</span>
                      <span className="flex items-center gap-1.5 text-xs font-bold text-cocoa/60">
                        <span className="h-2 w-2 rounded-full" style={{ background: providerDot[d.provider] }} />
                        {t.documents.providers[d.provider]}
                      </span>
                    </span>
                    <ExternalIcon className="h-4 w-4 shrink-0 text-leaf-dark" />
                  </a>
                </Reveal>
              ))}
            </ul>
          ) : (
            <Reveal variant="up" className="relative mx-auto mt-6 max-w-xl lg:mx-0">
              {/* «ярлычок» папки над карточкой */}
              <span aria-hidden className="org-sm-2 absolute -top-4 left-10 h-8 w-28 bg-lilac" />
              <div className="stitch org-2 relative bg-white/90 px-7 py-6 text-center shadow-[0_18px_36px_-26px_rgba(91,62,42,.7)] [--stitch:rgba(177,138,232,.5)] lg:px-9 lg:text-left">
                <Leaf className="sway absolute -top-3 right-12 w-6" color="#B18AE8" />
                <FileIcon className="bob absolute -top-6 -right-3 w-9 rotate-12" color="#FF9854" />
                <p className="text-lg font-black text-forest">{t.documents.emptyTitle}</p>
                <p className="mt-1.5 text-sm leading-relaxed font-semibold text-cocoa/75">{t.documents.emptyText}</p>
                <div className="mt-4 flex flex-wrap justify-center gap-2 lg:justify-start" aria-hidden>
                  {(["google", "mailru", "other"] as const).map((p, i) => (
                    <span key={p} className={`${i === 0 ? "blob-a" : i === 1 ? "blob-c" : "blob-e"} inline-flex items-center gap-1.5 bg-lilac/60 px-3 py-1 text-xs font-extrabold text-cocoa/70`}>
                      <FolderIcon className="w-4" color={folderColors[i]} />
                      {t.documents.providers[p]}
                    </span>
                  ))}
                </div>
              </div>
              <Grass className="absolute -bottom-3 left-6 w-12" />
            </Reveal>
          )}
        </div>
      </div>
      <Wave color="#FFEEF0" />
    </section>
  );
}
