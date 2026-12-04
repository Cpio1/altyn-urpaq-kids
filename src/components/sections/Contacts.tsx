"use client";

import { map2gis, site } from "@/config/site";
import { useLang } from "@/lib/i18n";
import { Reveal } from "../Reveal";
import { SectionTitle } from "../SectionTitle";
import { Sky } from "../Sky";
import { Fox, RoundTree, PineTree, Flower, Mushroom, Leaf, Grass, Bunny } from "../decor/Forest";
import { EnrollButton } from "../Enroll";
import { ClockIcon, InstagramIcon, PhoneIcon, PinIcon, RouteIcon, WhatsAppIcon } from "../decor/Icons";

/** Иллюстрированная заглушка карты (без выдуманных координат). */
function MapPlaceholder({ label }: { label: string }) {
  return (
    <div className="absolute inset-0 bg-[#D9F1C6]">
      <svg aria-hidden viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <path d="M-10 210C60 180 120 240 200 200s150-80 220-50" stroke="#FFF8E7" strokeWidth="26" fill="none" />
        <path d="M120-10c20 80-10 140 20 200s20 90 10 130" stroke="#FFF8E7" strokeWidth="18" fill="none" />
        <path d="M-10 90c90 20 160-10 240 10s120 30 190 0" stroke="#FFF8E7" strokeWidth="12" fill="none" />
        <circle cx="300" cy="60" r="34" fill="#A3DA86" />
        <circle cx="60" cy="260" r="40" fill="#A3DA86" />
        <path d="M320 230c20-10 50 0 60 20-30 10-50 0-60-20z" fill="#B0E2FB" />
      </svg>
      <RoundTree className="absolute top-[12%] left-[10%] w-[12%]" />
      <PineTree className="absolute right-[14%] bottom-[14%] w-[8%]" />
      <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-full">
        <div className="hop flex flex-col items-center">
          <span className="blob-b flex h-14 w-14 items-center justify-center bg-peach text-white shadow-lg">
            <PinIcon className="h-7 w-7" />
          </span>
          <span className="-mt-1 h-3 w-3 rotate-45 bg-peach" />
        </div>
      </div>
      <p className="absolute inset-x-4 bottom-5 mx-auto w-max max-w-[90%] rounded-full bg-white/90 px-4 py-1.5 text-center text-sm font-extrabold text-forest shadow">{label}</p>
    </div>
  );
}

export function Contacts() {
  const { t, lang } = useLang();

  const rows = [
    { icon: <PinIcon className="h-5 w-5" />, label: t.contacts.address, value: site.address[lang], bg: "bg-peach/45", shape: "org-sm-1" },
    { icon: <PhoneIcon className="h-5 w-5" />, label: t.contacts.phone, value: site.phone.display, links: [site.phone, site.phone2], bg: "bg-moss", shape: "org-sm-2" },
    { icon: <ClockIcon className="h-5 w-5" />, label: t.contacts.hours, value: site.hours, bg: "bg-sun/70", shape: "org-sm-3" },
    { icon: <InstagramIcon className="h-5 w-5" />, label: t.contacts.instagram, value: `@${site.instagram.handle}`, href: site.instagram.url, external: true, bg: "bg-rose", shape: "org-sm-4" },
  ];

  return (
    <section id="contacts" aria-labelledby="contacts-title" className="section section-screen bg-[#E6F6D6] pt-14 pb-24 lg:pt-[4vh] lg:pb-[9vh]">
      <div aria-hidden className="bg-stars pointer-events-none absolute inset-0 -z-10" />
      <Sky
        clouds={[
          { top: "6%", left: "4%", w: "70px", color: "#ffffff" },
          { top: "10%", left: "58%", w: "54px", color: "#D9C6F6", slow: true, hideMobile: true },
          { top: "4%", left: "86%", w: "62px", color: "#FFDFAE" },
        ]}
      />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 lg:grid-cols-[1fr_1.1fr] lg:gap-12 lg:px-8">
        <div>
          <SectionTitle id="contacts-title" title={t.contacts.title} lead={t.contacts.lead} align="responsive" />

          <Reveal variant="left" className="mt-5 text-center lg:mt-[2.6vh] lg:text-left">
            <p className="text-xs font-extrabold tracking-wider text-cocoa/60 uppercase">{site.legalName}</p>
            <p className="text-lg font-black text-forest lg:text-[clamp(1.05rem,2.6vh,1.35rem)]">{t.contacts.kindergarten}</p>
          </Reveal>

          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:mt-[2vh] lg:gap-3">
            {rows.map((r, i) => {
              const inner = (
                <>
                  <span className={`${["blob-a", "blob-c", "blob-e", "blob-b"][i]} flex h-10 w-10 shrink-0 items-center justify-center bg-white text-forest`}>{r.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-extrabold tracking-wide text-cocoa/60 uppercase">{r.label}</span>
                    {r.links ? (
                      r.links.map((p) => (
                        <a key={p.href} href={p.href} className="block text-[15px] leading-snug font-extrabold whitespace-nowrap text-forest underline-offset-2 hover:underline lg:text-[clamp(0.9rem,2vh,1rem)]">
                          {p.display}
                        </a>
                      ))
                    ) : (
                      <span className="block text-[15px] leading-snug font-extrabold break-words text-forest lg:text-[clamp(0.9rem,2vh,1rem)]">{r.value}</span>
                    )}
                  </span>
                </>
              );
              const cls = `${r.shape} ${r.bg} flex items-center gap-3 px-4 py-3 lg:py-[1.4vh] ${i === 0 ? "sm:col-span-2" : ""}`;
              return (
                <Reveal as="li" key={r.label} variant="up" delay={i * 70}>
                  {r.href ? (
                    <a href={r.href} {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`${cls} transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] hover:-translate-y-1`}>
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </Reveal>
              );
            })}
          </ul>

          <Reveal variant="up" delay={200} className="mt-5 flex flex-wrap items-center justify-center gap-3 lg:mt-[3vh] lg:justify-start">
            <EnrollButton className="h-14 w-full text-base sm:w-auto" />
            {/* Креативная кнопка WhatsApp — «облачко-сообщение» */}
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="wiggle-on-hover btn-bouncy pulse-ring blob-d relative inline-flex h-14 items-center gap-2.5 bg-leaf-dark pr-6 pl-5 text-base font-black text-white shadow-[0_12px_26px_-10px_rgba(52,128,30,.95)]"
            >
              <span className="wiggle-target">
                <WhatsAppIcon className="h-7 w-7" />
              </span>
              {t.contacts.whatsapp}
              <svg aria-hidden viewBox="0 0 20 14" className="absolute -bottom-2.5 left-7 w-5">
                <path d="M0 0h20L4 14z" fill="#34801E" />
              </svg>
            </a>
            <a href={site.phone.href} className="btn-bouncy blob-b inline-flex h-12 items-center gap-2 bg-peach px-5 font-extrabold text-cocoa hover:bg-sun">
              <PhoneIcon className="h-5 w-5" /> {t.contacts.call}
            </a>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-bouncy blob-c inline-flex h-12 items-center gap-2 bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] px-5 font-extrabold text-white"
            >
              <InstagramIcon className="h-5 w-5" /> Instagram
            </a>
          </Reveal>
        </div>

        {/* Карта 2GIS */}
        <Reveal variant="pop" delay={120} className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div aria-hidden className="frame-map absolute -inset-[3%] translate-x-[2%] translate-y-[3%] bg-sun/60" />
          <div className="shape-shadow relative">
          <div className="frame frame-map relative h-[300px] p-[6px] sm:h-[360px] lg:h-[min(54vh,460px)]">
          <div className="frame-in frame-map relative bg-moss">
            {map2gis.embedUrl ? (
              <iframe
                src={map2gis.embedUrl}
                title={t.contacts.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
              />
            ) : (
              <MapPlaceholder label={t.contacts.mapSoon} />
            )}
          </div>
          </div>
          </div>
          {map2gis.routeUrl && (
            <a
              href={map2gis.routeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-bouncy blob-a absolute -bottom-5 left-1/2 inline-flex h-12 -translate-x-1/2 items-center gap-2 bg-sun px-5 font-extrabold whitespace-nowrap text-forest shadow-lg"
            >
              <RouteIcon className="h-5 w-5" /> {t.contacts.route}
            </a>
          )}
          <Fox className="hop absolute -top-10 -right-1 w-16 lg:-top-12 lg:-right-4 lg:w-20" />
          <Flower className="sway absolute -bottom-4 -left-2 w-7" color="#FFD43B" center="#FF9854" />
          <Leaf className="sway-alt absolute top-[20%] -left-3 w-6" />
        </Reveal>
      </div>

      {/* лесная опушка внизу */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between px-3">
        <PineTree className="sway w-8 lg:w-12" />
        <Grass className="w-10 lg:w-14" />
        <Mushroom className="w-7 lg:w-9" />
        <RoundTree className="sway-alt hidden w-12 sm:block lg:w-16" />
        <Bunny className="hop-late w-8 lg:w-10" />
        <Grass className="hidden w-14 sm:block" color="#A3DA86" />
        <Flower className="sway w-5 lg:w-7" />
        <RoundTree className="sway w-10 lg:w-14" color="#479A2E" />
      </div>
    </section>
  );
}
