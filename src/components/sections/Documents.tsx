"use client";

import { documentsUrl } from "@/config/site";
import { useLang } from "@/lib/i18n";
import { Reveal } from "../Reveal";
import { SectionTitle } from "../SectionTitle";
import { Sky, Wave } from "../Sky";
import { FileIcon, FolderIcon, Owl, Leaf, Flower, Mushroom, Sprout } from "../decor/Forest";
import { ExternalIcon } from "../decor/Icons";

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

/** Большая «лесная» кнопка-папка: асимметричная форма, листочки и цветочки разлетаются при наведении. */
function DocsButton({ label }: { label: string }) {
  const fly = "transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]";
  return (
    <a
      href={documentsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative inline-flex max-w-full outline-none"
    >
      {/* декор вокруг кнопки: обёртка двигается при наведении, сам листок покачивается */}
      <span aria-hidden className={`${fly} absolute -top-3 -left-2 w-6 group-hover:-translate-x-1.5 group-hover:-translate-y-2 group-hover:-rotate-12`}>
        <Leaf className="sway w-full" color="#65B849" />
      </span>
      <span aria-hidden className={`${fly} absolute -right-1 -bottom-3 z-10 w-5 group-hover:translate-x-1.5 group-hover:translate-y-1.5`}>
        <Leaf className="sway-alt w-full -scale-x-100" color="#B18AE8" />
      </span>
      <span aria-hidden className={`${fly} absolute -top-6 right-8 w-6 rotate-12 group-hover:-translate-y-2 group-hover:rotate-[30deg]`}>
        <Flower className="w-full" color="#FF7FA8" />
      </span>
      <span aria-hidden className={`${fly} absolute -bottom-5 left-12 z-10 w-5 -rotate-12 group-hover:translate-y-1.5 group-hover:-rotate-[28deg]`}>
        <Flower className="w-full" color="#65C7F7" />
      </span>

      <span
        className="org-sm-2 relative flex items-center gap-3 bg-gradient-to-br from-[#FFD43B] via-[#FFB347] to-[#FF9854] py-3 pr-5 pl-3 shadow-[0_16px_30px_-16px_rgba(214,110,30,.75)] ring-4 ring-white/80 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-1 group-hover:-rotate-1 group-hover:scale-[1.04] group-hover:shadow-[0_22px_36px_-16px_rgba(214,110,30,.85)] group-focus-visible:ring-forest group-active:translate-y-0.5 group-active:scale-[1.02] sm:gap-4 sm:py-3.5 sm:pr-6"
      >
        <span className="blob-a flex h-14 w-14 shrink-0 items-center justify-center bg-white shadow-inner sm:h-16 sm:w-16">
          <FolderIcon
            className="w-10 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-0.5 group-hover:-rotate-[10deg] group-hover:scale-110 sm:w-11"
            color="#65B849"
          />
        </span>
        <span className="min-w-0 text-left text-lg leading-tight font-black text-forest sm:text-xl">{label}</span>
        <span className="blob-c flex h-8 w-8 shrink-0 items-center justify-center bg-white/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-12">
          <ExternalIcon className="h-4 w-4 text-forest" />
        </span>
      </span>
    </a>
  );
}

export function Documents() {
  const { t } = useLang();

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
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:px-8">
        <Reveal variant="left" className="order-2 mx-auto w-full max-w-[170px] sm:max-w-[230px] lg:order-1 lg:max-w-[320px]">
          <StumpScene className="aspect-[1.2] w-full" />
        </Reveal>

        <div className="order-1 flex flex-col items-center lg:order-2 lg:items-start">
          <SectionTitle id="documents-title" title={t.documents.title} align="responsive" accent="#B18AE8" />
          <Reveal variant="pop" className="mt-9 px-3">
            <DocsButton label={t.documents.button} />
          </Reveal>
        </div>
      </div>
      <Wave color="#FFEEF0" />
    </section>
  );
}
