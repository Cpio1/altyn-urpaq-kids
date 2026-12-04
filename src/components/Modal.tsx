"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useLang } from "@/lib/i18n";
import { CloseIcon } from "./decor/Icons";
import { Leaf, Flower } from "./decor/Forest";

/**
 * Блокирует прокрутку страницы, пока открыто хотя бы одно окно.
 * Счётчик нужен, чтобы вложенные/последовательные окна не «отпускали» прокрутку раньше времени.
 */
let locks = 0;
let saved = { overflow: "", paddingRight: "" };
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const body = document.body;
    if (locks === 0) {
      saved = { overflow: body.style.overflow, paddingRight: body.style.paddingRight };
      const gap = window.innerWidth - document.documentElement.clientWidth;
      body.style.overflow = "hidden";
      if (gap > 0) body.style.paddingRight = `${gap}px`;
    }
    locks++;
    return () => {
      locks--;
      if (locks === 0) {
        body.style.overflow = saved.overflow;
        body.style.paddingRight = saved.paddingRight;
      }
    };
  }, [active]);
}

type Props = {
  open: boolean;
  onClose: () => void;
  /** Подпись окна для экранных читалок */
  label: string;
  children: ReactNode;
  /** Ширина окна (Tailwind-класс max-w-*) */
  size?: string;
  /** Цвет фона окна */
  tone?: string;
  /** Дополнительные обработчики клавиш (например, стрелки) */
  onKey?: (e: KeyboardEvent) => void;
};

/**
 * Модальное окно в стиле «Сказочного леса»:
 * закрывается по Escape, по нажатию вне окна и кнопкой; блокирует прокрутку страницы;
 * на телефоне выезжает снизу и занимает почти весь экран.
 */
export function Modal({ open, onClose, label, children, size = "max-w-3xl", tone = "bg-cream", onKey }: Props) {
  const { t } = useLang();
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useScrollLock(open);

  const keyRef = useRef(onKey);
  keyRef.current = onKey;
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    closeBtn.current?.focus({ preventScroll: true });
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeRef.current();
        return;
      }
      keyRef.current?.(e);
    };
    window.addEventListener("keydown", handler);
    return () => {
      window.removeEventListener("keydown", handler);
      lastFocus.current?.focus?.({ preventScroll: true });
    };
  }, [open]);

  if (!open || !mounted) return null;

  return createPortal(
    <div
      className="lightbox-enter fixed inset-0 z-[70] flex items-end justify-center bg-[#1f2a1a]/70 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className={`modal-pop relative flex max-h-[94dvh] w-full ${size} flex-col overflow-hidden rounded-t-[2.2rem] ${tone} shadow-[0_30px_60px_-30px_rgba(0,0,0,.6)] sm:max-h-[min(92dvh,900px)] sm:rounded-[2.6rem]`}
      >
        {/* декоративные листочки по углам */}
        <Leaf className="sway pointer-events-none absolute top-3 left-5 z-10 h-7 w-6" color="#65B849" />
        <Leaf className="sway-alt pointer-events-none absolute top-4 left-11 z-10 h-5 w-4 rotate-12" color="#FFD43B" />
        <Flower className="sway pointer-events-none absolute right-4 bottom-3 z-10 hidden h-8 w-6 sm:block" color="#FF9854" center="#FFD43B" />
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label={t.ui.close}
          className="btn-bouncy blob-b absolute top-3 right-3 z-20 flex h-11 w-11 items-center justify-center bg-white text-forest shadow-md sm:top-4 sm:right-4"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
      </div>
    </div>,
    document.body,
  );
}

/** Свайп влево/вправо: возвращает обработчики для touch-событий. */
export function useSwipe(onLeft: () => void, onRight: () => void, threshold = 45) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onTouchStart: (e: React.TouchEvent) => {
      start.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    },
    onTouchEnd: (e: React.TouchEvent) => {
      if (!start.current) return;
      const dx = e.changedTouches[0].clientX - start.current.x;
      const dy = e.changedTouches[0].clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) > threshold && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? onLeft : onRight)();
    },
  };
}
