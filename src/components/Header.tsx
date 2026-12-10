"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { useLang } from "@/lib/i18n";
import { sectionIds, site, type SectionId } from "@/config/site";
import { Leaf, Flower, Cloud, Tulip, RoundTree, Chick, Porridge, Sun, ArtIcon, FolderIcon, Mushroom } from "./decor/Forest";
import { CloseIcon, InstagramIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./decor/Icons";
import { EnrollButton, openEnroll } from "./Enroll";
import { useScrollLock } from "./Modal";

function Logo() {
  return (
    <svg aria-hidden viewBox="0 0 44 44" className="h-9 w-9 shrink-0 lg:h-10 lg:w-10">
      <path d="M22 3c11 0 19 8 19 19s-8 19-19 19S3 33 3 22 11 3 22 3z" fill="#FFD43B" />
      <path d="M20 38c1-6 1-10 0-14h4c-1 4-1 8 0 14z" fill="#8D5F3C" />
      <circle cx="22" cy="18" r="10" fill="#65B849" />
      <circle cx="15" cy="23" r="6" fill="#65B849" />
      <circle cx="29" cy="23" r="6" fill="#65B849" />
      <circle cx="19" cy="15" r="3" fill="#fff" opacity=".35" />
      <circle cx="26" cy="20" r="1.8" fill="#FF9854" />
    </svg>
  );
}

export function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t.ui.switchLang} className={`relative flex h-9 w-[92px] shrink-0 items-center rounded-full bg-moss/60 p-1 ${className}`}>
      <span
        aria-hidden
        className="absolute top-1 left-1 h-7 w-[42px] rounded-full bg-white shadow-sm transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)]"
        style={{ transform: lang === "kz" ? "translateX(42px)" : "none" }}
      />
      {(["ru", "kz"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          lang={l === "kz" ? "kk" : "ru"}
          className={`relative z-10 h-7 w-[42px] rounded-full text-sm font-extrabold transition-colors ${lang === l ? "text-forest" : "text-forest/60 hover:text-forest"}`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

/* ---------- маленькие иконки разделов ---------- */
function CameraIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 40 34" className={className}>
      <rect x="2" y="8" width="36" height="24" rx="8" fill="#65C7F7" />
      <path d="M12 8l3-5h10l3 5z" fill="#35AAE6" />
      <circle cx="20" cy="20" r="8" fill="#fff" />
      <circle cx="20" cy="20" r="4.6" fill="#2F5A2A" />
      <circle cx="18.4" cy="18.4" r="1.4" fill="#fff" />
      <circle cx="32" cy="13" r="2" fill="#FFD43B" />
    </svg>
  );
}
function HeartIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 22" className={className}>
      <path d="M12 21s-9-5.6-9-12A5 5 0 0112 6a5 5 0 019 3c0 6.4-9 12-9 12z" fill="#F2654A" />
      <ellipse cx="7.5" cy="8" rx="1.8" ry="1.2" fill="#fff" opacity=".5" transform="rotate(-30 7.5 8)" />
    </svg>
  );
}
const PinBadge = ({ className }: { className?: string }) => (
  <span className={`flex items-center justify-center text-peach-dark ${className}`}>
    <PinIcon className="h-full w-full" />
  </span>
);

const NAV_ICON: Record<SectionId, ComponentType<{ className?: string }>> = {
  about: RoundTree,
  groups: Chick,
  nutrition: Porridge,
  day: Sun,
  clubs: ArtIcon,
  gallery: CameraIcon,
  documents: FolderIcon,
  reviews: HeartIcon,
  contacts: PinBadge,
};
const NAV_BG = ["bg-moss", "bg-sun/80", "bg-peach/60", "bg-sky", "bg-lilac", "bg-[#C9EDB4]", "bg-[#E7DAFB]", "bg-rose", "bg-sun/60"];
const NAV_SHAPE = ["blob-a", "blob-c", "blob-e", "blob-b", "blob-f", "blob-d", "pebble", "blob-a", "blob-c"];
const ACTIVE_BG = ["bg-moss/70", "bg-sun/50", "bg-peach/35", "bg-sky/70", "bg-lilac/70", "bg-[#C9EDB4]", "bg-[#E7DAFB]", "bg-rose/60", "bg-sun/45"];

/** Анимированная иконка бургера: три «веточки» складываются в крестик. */
function BurgerIcon({ open }: { open: boolean }) {
  return (
    <span aria-hidden className="burger relative flex h-5 w-5 flex-col items-center justify-center gap-[4px]">
      <span className="block h-[3px] w-5 rounded-full bg-forest" style={{ transform: open ? "translateY(7px) rotate(45deg)" : "none" }} />
      <span className="block h-[3px] self-start rounded-full bg-forest" style={{ width: open ? 0 : 13, opacity: open ? 0 : 1 }} />
      <span className="block h-[3px] w-5 rounded-full bg-forest" style={{ transform: open ? "translateY(-7px) rotate(-45deg)" : "none" }} />
    </span>
  );
}

export function Header() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<SectionId | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pendingTarget = useRef<string | null>(null);
  const wasOpen = useRef(false);

  useScrollLock(open);

  // подсветка текущего раздела
  useEffect(() => {
    const els = sectionIds.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id as SectionId);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (window.scrollY < window.innerHeight * 0.4) setActive(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const close = useCallback(() => setOpen(false), []);

  // открытие: фокус на крестик; закрытие: прокрутка к выбранному разделу и возврат фокуса
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      const id = window.setTimeout(() => closeBtn.current?.focus({ preventScroll: true }), 60);
      return () => window.clearTimeout(id);
    }
    if (!wasOpen.current) return;
    wasOpen.current = false;
    const target = pendingTarget.current;
    pendingTarget.current = null;
    // прокрутку запускаем после снятия блокировки (следующий кадр)
    requestAnimationFrame(() => {
      if (target) {
        const el = document.getElementById(target);
        // html { scroll-padding-top: var(--header-h) } учитывает высоту шапки
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", `#${target}`);
      }
      menuBtn.current?.focus({ preventScroll: true });
    });
  }, [open]);

  // Escape и удержание фокуса внутри панели
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = [...panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  const goTo = (e: React.MouseEvent, id: SectionId) => {
    e.preventDefault();
    pendingTarget.current = id;
    close();
  };

  const goHome = (e: React.MouseEvent) => {
    e.preventDefault();
    close();
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", window.location.pathname + window.location.search);
  };

  const delay = (i: number) => ({ transitionDelay: open ? `${140 + i * 45}ms` : "0ms" });

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* ---------- Шапка ---------- */}
      <div
        className={`relative z-20 flex h-[var(--header-h)] items-center transition-[background-color,box-shadow] duration-500 ${
          scrolled ? "bg-cream/95 shadow-[0_6px_24px_-14px_rgba(47,90,42,.45)] backdrop-blur-md" : "bg-cream/70 backdrop-blur-sm"
        }`}
      >
        <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-4 lg:px-8">
          <a href="#top" onClick={goHome} aria-label={t.ui.toHome} className="group flex min-w-0 items-center gap-2">
            <span className="transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-rotate-12 group-hover:scale-110">
              <Logo />
            </span>
            <span className="truncate text-[16px] font-black tracking-wide text-forest min-[400px]:text-[17px] sm:text-lg lg:text-xl">
              ALTYN <span className="text-sun-dark">URPAQ</span>
            </span>
          </a>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={openEnroll}
              className="btn-bouncy blob-d inline-flex h-10 items-center gap-1.5 bg-gradient-to-r from-peach to-[#FF7A59] px-2.5 text-[13px] font-black text-white shadow-[0_8px_18px_-10px_rgba(238,122,53,.95)] min-[400px]:px-3 min-[400px]:text-sm sm:px-4"
            >
              <Leaf className="hidden h-4 w-3.5 shrink-0 min-[400px]:block" color="#FFF8E7" />
              <span className="max-[359px]:sr-only">{t.ui.enrollShort}</span>
            </button>
            <LangSwitch className="hidden sm:flex" />
            <button
              ref={menuBtn}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-haspopup="dialog"
              aria-label={t.ui.openMenu}
              className="wiggle-on-hover btn-bouncy blob-b relative inline-flex h-10 items-center gap-2 bg-sun px-3 text-sm font-black text-forest shadow-[0_8px_18px_-12px_rgba(201,138,26,.9)] sm:px-4"
            >
              <span className="wiggle-target flex">
                <BurgerIcon open={open} />
              </span>
              <span className="hidden sm:inline">{t.ui.menu}</span>
            </button>
          </div>
        </div>
        <svg aria-hidden viewBox="0 0 1440 14" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-[10px] h-[11px] w-full">
          <path d="M0 0h1440v4c-40 0-60 8-100 8s-60-8-100-8-60 8-100 8-60-8-100-8-60 8-100 8-60-8-100-8-60 8-100 8-60-8-100-8-60 8-100 8-60-8-100-8-60 8-100 8-60-8-100-8-60 8-100 8-60-8-100-8-60 8-100 8S40 4 0 4z" fill={scrolled ? "rgba(255,248,231,.95)" : "rgba(255,248,231,.7)"} />
        </svg>
      </div>

      {/* ---------- Затемнение страницы ---------- */}
      <div aria-hidden onClick={close} className={`side-overlay fixed inset-0 z-[55] bg-[#1f2a1a]/40 backdrop-blur-[2px] ${open ? "open" : ""}`} />

      {/* ---------- Боковое меню ---------- */}
      <div
        id="site-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={t.ui.menu}
        aria-hidden={!open}
        inert={!open}
        className={`side-panel fixed top-0 right-0 z-[60] flex h-[100dvh] w-[88vw] max-w-[380px] flex-col sm:w-[360px] lg:w-[370px] ${open ? "open" : ""}`}
      >
        {/* волнистая органическая левая граница */}
        <svg aria-hidden viewBox="0 0 40 800" preserveAspectRatio="none" className="absolute top-0 -left-[26px] h-full w-[27px]">
          <path d="M40 0H22C8 40 30 80 16 130S4 220 20 270 34 360 16 420 2 520 18 570 36 660 18 720 10 780 24 800H40z" fill="#FFF8E7" />
          <path d="M22 0C8 40 30 80 16 130S4 220 20 270 34 360 16 420 2 520 18 570 36 660 18 720 10 780 24 800" fill="none" stroke="#A3DA86" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
        </svg>

        <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-cream">
          {/* декор */}
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="blob-a morph absolute -top-16 -right-14 h-44 w-44 bg-moss/45" />
            <div className="blob-c morph absolute -bottom-20 -left-10 h-40 w-40 bg-sun/30" />
            <Cloud className="drift-slow absolute top-[72px] right-6 w-14" color="#B0E2FB" />
            <Cloud className="drift absolute top-[46%] -right-3 w-10" color="#FFDFAE" />
          </div>

          {/* верх панели */}
          <div className="relative flex items-center justify-between gap-3 px-5 pt-3 pb-2">
            <p className="flex items-center gap-1.5 text-[13px] font-extrabold tracking-wide text-cocoa/60 uppercase">
              <Leaf className="h-4 w-3.5" color="#65B849" />
              {t.ui.sections}
            </p>
            <button
              ref={closeBtn}
              type="button"
              onClick={close}
              aria-label={t.ui.closeMenu}
              className="btn-bouncy blob-b flex h-11 w-11 items-center justify-center bg-white text-forest shadow-md"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>

          {/* пункты меню */}
          <nav aria-label={t.ui.menu} className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-3 [scrollbar-width:thin]">
            <ul className="flex flex-col gap-0.5">
              {sectionIds.map((id, i) => {
                const Icon = NAV_ICON[id];
                const on = active === id;
                return (
                  <li key={id} className="side-item" style={delay(i)}>
                    <a
                      href={`#${id}`}
                      onClick={(e) => goTo(e, id)}
                      aria-current={on ? "location" : undefined}
                      className={`group relative flex min-h-11 items-center gap-3 py-1.5 [@media(max-height:740px)]:min-h-10 [@media(max-height:740px)]:py-1 pr-3 pl-2 text-[16px] leading-tight font-extrabold transition-colors ${
                        on ? `org-sm-1 ${ACTIVE_BG[i]} text-forest` : "rounded-[1.4rem] text-forest/85 hover:bg-white/70 hover:text-forest"
                      }`}
                    >
                      <span className={`${NAV_SHAPE[i]} ${NAV_BG[i]} flex h-9 w-9 shrink-0 items-center justify-center transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-rotate-6 group-hover:scale-110`}>
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="min-w-0 flex-1">{t.nav[id]}</span>
                      {on && <Flower className="h-5 w-4 shrink-0" color="#FF9854" center="#FFD43B" />}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* низ панели: запись и связь */}
          <div className="side-item relative border-t-2 border-dashed border-moss/60 px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]" style={delay(sectionIds.length)}>
            <EnrollButton onClick={close} className="h-12 w-full text-[15px]" />
            <p className="mt-3 mb-1.5 text-[12px] font-extrabold tracking-wide text-cocoa/55 uppercase [@media(max-height:740px)]:sr-only">{t.ui.contactUs}</p>
            <div className="[@media(max-height:740px)]:mt-2.5" />
            <div className="flex flex-wrap items-center gap-2">
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="btn-bouncy blob-d inline-flex h-10 items-center gap-1.5 bg-leaf-dark px-3.5 text-sm font-extrabold text-white hover:bg-leaf-deep">
                <WhatsAppIcon className="h-5 w-5" /> <span className="[@media(max-height:740px)]:hidden">WhatsApp</span>
              </a>
              <a href={site.phone.href} aria-label={site.phone.display} className="btn-bouncy blob-b inline-flex h-10 items-center gap-1.5 bg-peach px-3 text-sm font-extrabold whitespace-nowrap text-cocoa">
                <PhoneIcon className="h-4 w-4" /> <span className="[@media(max-height:740px)]:hidden">{site.phone.display}</span>
              </a>
              <a href={site.phone2.href} aria-label={site.phone2.display} className="btn-bouncy blob-c inline-flex h-10 items-center gap-1.5 bg-sky px-3 text-sm font-extrabold whitespace-nowrap text-cocoa">
                <PhoneIcon className="h-4 w-4" /> <span className="[@media(max-height:740px)]:hidden">{site.phone2.display}</span>
              </a>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram @${site.instagram.handle}`}
                className="btn-bouncy blob-e flex h-10 w-10 items-center justify-center bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <LangSwitch className="sm:hidden" />
            </div>
            <Tulip className="sway pointer-events-none absolute -top-5 right-16 w-4" color="#FF9854" />
            <Mushroom className="pointer-events-none absolute -top-4 right-6 w-6" />
          </div>
        </div>
      </div>
    </header>
  );
}
