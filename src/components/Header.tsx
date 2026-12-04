"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { sectionIds, site, type SectionId } from "@/config/site";
import { Leaf, Mushroom, RoundTree, Sun, Flower, Hedgehog } from "./decor/Forest";
import { PhoneIcon, WhatsAppIcon } from "./decor/Icons";
import { EnrollButton } from "./Enroll";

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

// useLayoutEffect только в браузере (при статической сборке — обычный useEffect)
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function Header() {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  /*
   * Меню в строку показывается, только если оно целиком помещается в шапку
   * (зависит от ширины экрана и языка — казахские названия длиннее).
   * Иначе — бургер. Так пункты никогда не накладываются и не выходят за экран.
   */
  const [fits, setFits] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const check = () => {
      const bar = barRef.current;
      const logo = logoRef.current;
      const meas = measureRef.current;
      const right = rightRef.current;
      if (!bar || !logo || !meas || !right) return;
      const cs = getComputedStyle(bar);
      const inner = bar.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const langW = 92; // переключатель языка
      // полная ширина логотипа (сам текст может быть обрезан многоточием)
      const logoW = (logo.firstElementChild as HTMLElement).offsetWidth + 8 + (logo.lastElementChild as HTMLElement).scrollWidth;
      const need = logoW + meas.scrollWidth + langW + 3 * 12 + 8;
      const ok = window.innerWidth >= 1024 && need <= inner;
      setFits(ok);
      if (ok) setOpen(false);
    };
    check();
    const ro = new ResizeObserver(check);
    if (barRef.current) ro.observe(barRef.current);
    document.fonts?.ready.then(check).catch(() => {});
    return () => ro.disconnect();
  }, [lang]);
  const [active, setActive] = useState<SectionId | null>(null);
  const [scrolled, setScrolled] = useState(false);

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

  // блокировка прокрутки и Escape для мобильного меню
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const goHome = (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", window.location.pathname);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`relative z-20 flex h-[var(--header-h)] items-center transition-[background-color,box-shadow] duration-500 ${
          scrolled || open ? "bg-cream/95 shadow-[0_6px_24px_-14px_rgba(47,90,42,.45)] backdrop-blur-md" : "bg-cream/70 backdrop-blur-sm"
        }`}
      >
        <div ref={barRef} className="relative mx-auto flex w-full max-w-[1520px] items-center justify-between gap-3 px-4 lg:px-8">
          {/* невидимая копия меню — только для измерения ширины */}
          <div ref={measureRef} aria-hidden className="pointer-events-none invisible absolute top-0 left-0 flex w-max gap-0.5">
            {sectionIds.map((id) => (
              <span key={id} className="rounded-full px-2.5 py-1.5 text-[14.5px] font-bold whitespace-nowrap">
                {t.nav[id]}
              </span>
            ))}
          </div>
          <a ref={logoRef} href="#top" onClick={goHome} aria-label={t.ui.toHome} className="group flex min-w-0 items-center gap-2">
            <span className="transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] group-hover:-rotate-12 group-hover:scale-110">
              <Logo />
            </span>
            <span className="truncate text-lg font-black tracking-wide text-forest lg:text-xl">
              ALTYN <span className="text-sun-dark">URPAQ</span>
            </span>
          </a>

          <nav aria-label="Main" className={`${fits ? "flex" : "hidden"} items-center gap-0.5`}>
            {sectionIds.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className={`group relative rounded-full px-2.5 py-1.5 text-[14.5px] font-bold whitespace-nowrap transition-colors ${
                  active === id ? "text-forest" : "text-forest/70 hover:text-forest"
                }`}
              >
                <span
                  aria-hidden
                  className={`blob-a absolute inset-0 -z-10 bg-moss/70 transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] ${
                    active === id ? "scale-100" : "scale-0 group-hover:scale-90"
                  }`}
                />
                {t.nav[id]}
              </a>
            ))}
          </nav>

          <div ref={rightRef} className="flex shrink-0 items-center gap-2">
            <LangSwitch className="hidden sm:flex" />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.ui.closeMenu : t.ui.openMenu}
              className={`burger btn-bouncy blob-b relative ${fits ? "hidden" : "flex"} h-11 w-11 flex-col items-center justify-center gap-[5px] bg-sun`}
            >
              <span className="block h-[3px] w-5 rounded-full bg-forest" style={{ transform: open ? "translateY(8px) rotate(45deg)" : "none" }} />
              <span className="block h-[3px] rounded-full bg-forest" style={{ width: open ? 0 : 14, opacity: open ? 0 : 1 }} />
              <span className="block h-[3px] w-5 rounded-full bg-forest" style={{ transform: open ? "translateY(-8px) rotate(-45deg)" : "none" }} />
            </button>
          </div>
        </div>
        <svg aria-hidden viewBox="0 0 1440 14" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-[10px] h-[11px] w-full">
          <path d="M0 0h1440v4c-40 0-60 8-100 8s-60-8-100-8-60 8-100 8-60-8-100-8-60 8-100 8-60-8-100-8-60 8-100 8-60-8-100-8-60 8-100 8-60-8-100-8-60 8-100 8-60-8-100-8-60 8-100 8-60-8-100-8-60 8-100 8S40 4 0 4z" fill={scrolled || open ? "rgba(255,248,231,.95)" : "rgba(255,248,231,.7)"} />
        </svg>
      </div>

      {/* Мобильное меню */}
      <div
        id="mobile-menu"
        className={`menu-panel fixed inset-x-0 top-0 z-10 h-[100dvh] overflow-y-auto bg-cream pt-[calc(var(--header-h)+16px)] ${fits ? "hidden" : ""} ${open ? "open" : "pointer-events-none"}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="blob-a morph absolute -top-10 -right-16 h-56 w-56 bg-moss/50" />
          <div className="blob-c morph absolute bottom-24 -left-20 h-48 w-48 bg-sun/30" />
          <Sun className="absolute top-[calc(var(--header-h)+8px)] right-5 h-14 w-14 opacity-90" />
          <RoundTree className="sway absolute right-4 bottom-6 h-24 w-20" />
          <Mushroom className="absolute right-24 bottom-6 h-9 w-9" />
          <Flower className="sway-alt absolute bottom-6 left-24 h-10 w-8" color="#FFD43B" center="#FF9854" />
          <Hedgehog className="hop absolute bottom-6 left-5 h-10 w-14" />
        </div>
        <nav aria-label="Mobile" className="relative mx-auto max-w-3xl px-6 pb-44">
          <div className="menu-item mb-4" style={{ transitionDelay: open ? "80ms" : "0ms" }}>
            <EnrollButton onClick={() => setOpen(false)} className="h-13 w-full text-base sm:w-auto" />
          </div>
          <ul className="grid gap-1.5 sm:grid-cols-2 sm:gap-x-6">
            {sectionIds.map((id, i) => {
              const colors = ["bg-moss", "bg-sun/70", "bg-peach/60", "bg-sky", "bg-lilac", "bg-rose", "bg-moss", "bg-sun/70", "bg-peach/60"];
              const shapes = ["blob-a", "blob-b", "blob-c", "blob-d", "blob-e", "blob-f", "pebble", "blob-a", "blob-c"];
              return (
                <li key={id} className="menu-item" style={{ transitionDelay: open ? `${120 + i * 45}ms` : "0ms" }}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 rounded-full py-1.5 pr-4 text-lg leading-tight font-extrabold text-forest sm:text-xl ${active === id ? "translate-x-1" : ""}`}
                  >
                    <span className={`${shapes[i]} ${colors[i]} flex h-10 w-10 shrink-0 items-center justify-center`}>
                      <Leaf className="h-5 w-4" color="#479A2E" />
                    </span>
                    {t.nav[id]}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="menu-item mt-6 flex flex-wrap items-center gap-3" style={{ transitionDelay: open ? "640ms" : "0ms" }}>
            <LangSwitch className="sm:hidden" />
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-bouncy blob-d flex h-11 items-center gap-2 bg-leaf-dark px-4 font-extrabold text-white hover:bg-leaf-deep">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp
            </a>
          </div>
          <ul className="menu-item mt-4 flex flex-col gap-2" style={{ transitionDelay: open ? "700ms" : "0ms" }}>
            {[site.phone, site.phone2].map((p, i) => (
              <li key={p.href}>
                <a href={p.href} className={`btn-bouncy ${i ? "blob-c bg-sky" : "blob-b bg-peach"} inline-flex h-11 items-center gap-2 px-4 font-extrabold whitespace-nowrap text-cocoa`}>
                  <PhoneIcon className="h-5 w-5" /> {p.display}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
