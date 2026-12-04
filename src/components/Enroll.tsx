"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { site } from "@/config/site";
import { useLang } from "@/lib/i18n";
import { Modal } from "./Modal";
import { ChevronIcon, WhatsAppIcon } from "./decor/Icons";
import { Bunny, Sprout } from "./decor/Forest";

const OPEN_EVENT = "altyn:enroll";

/** Открыть окно записи из любого места сайта. */
export const openEnroll = () => window.dispatchEvent(new Event(OPEN_EVENT));

/** Заметная кнопка «Записаться в детский сад». */
export function EnrollButton({ className = "", onClick }: { className?: string; onClick?: () => void }) {
  const { t } = useLang();
  return (
    <button
      type="button"
      onClick={() => {
        onClick?.();
        openEnroll();
      }}
      className={`wiggle-on-hover btn-bouncy blob-a relative inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-peach to-[#FF7A59] px-6 font-black text-white shadow-[0_12px_26px_-12px_rgba(238,122,53,.95)] ${className}`}
    >
      <span className="wiggle-target">
        <Sprout className="h-6 w-6" />
      </span>
      {t.enroll.button}
    </button>
  );
}

type Fields = { parent: string; child: string; age: string; phone: string; comment: string };
const EMPTY: Fields = { parent: "", child: "", age: "", phone: "", comment: "" };

/** Казахстанский мобильный номер: +7 / 8 и 10 цифр, код оператора начинается с 7. */
function normalizePhone(raw: string): string | null {
  let d = raw.replace(/\D/g, "");
  if (d.length === 11 && (d[0] === "8" || d[0] === "7")) d = d.slice(1);
  if (d.length !== 10 || d[0] !== "7") return null;
  return `+7 ${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6, 8)} ${d.slice(8)}`;
}

/**
 * Окно с формой заявки. Данные никуда не сохраняются (ни localStorage, ни сервер):
 * после проверки формируется сообщение и открывается WhatsApp на основном номере.
 */
export function EnrollModal() {
  const { t } = useLang();
  const e = t.enroll;
  const uid = useId();
  const [open, setOpen] = useState(false);
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sentToWa, setSentToWa] = useState(false);

  useEffect(() => {
    const on = () => {
      setSentToWa(false);
      setErrors({});
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, on);
    return () => window.removeEventListener(OPEN_EVENT, on);
  }, []);

  const close = () => {
    setOpen(false);
    // персональные данные не храним дольше, чем открыто окно
    setF(EMPTY);
  };

  const set = (k: keyof Fields) => (ev: { target: { value: string } }) => {
    setF((p) => ({ ...p, [k]: ev.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const next: typeof errors = {};
    if (!f.parent.trim()) next.parent = e.required;
    if (!f.child.trim()) next.child = e.required;
    if (!f.age) next.age = e.required;
    const phone = normalizePhone(f.phone);
    if (!f.phone.trim()) next.phone = e.required;
    else if (!phone) next.phone = e.phoneInvalid;
    setErrors(next);
    if (Object.keys(next).length) {
      const first = (["parent", "child", "age", "phone"] as const).find((k) => next[k]);
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    const m = e.message;
    const text = [
      m.hello,
      "",
      `${m.parent}: ${f.parent.trim()}`,
      `${m.child}: ${f.child.trim()}`,
      `${m.age}: ${f.age}`,
      `${m.phone}: ${phone}`,
      `${m.comment}: ${f.comment.trim() || "—"}`,
    ].join("\n");
    window.open(`${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    // Это не «успешная отправка»: заявка уйдёт, только когда родитель нажмёт «Отправить» в WhatsApp.
    setSentToWa(true);
  };

  const field = "w-full rounded-[1.1rem] border-2 bg-white px-4 py-2.5 text-[16px] font-bold text-forest outline-none transition-colors placeholder:text-cocoa/35 focus:border-leaf";
  const border = (k: keyof Fields) => (errors[k] ? "border-[#E5533D]" : "border-moss");
  const label = "mb-1 block text-sm font-extrabold text-cocoa/80";
  const err = (k: keyof Fields) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className="mt-1 text-[13px] font-bold text-[#C8402B]">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Fields) => ({ "aria-invalid": Boolean(errors[k]), "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined });

  return (
    <Modal open={open} onClose={close} label={e.title} size="max-w-xl" tone="bg-[#FFF8E7]">
      <div className="relative px-5 pt-14 pb-6 sm:px-9 sm:pt-12 sm:pb-8">
        <div aria-hidden className="blob-c morph pointer-events-none absolute -top-16 -right-16 h-44 w-44 bg-sun/40" />
        <div aria-hidden className="blob-a morph pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 bg-moss/40" />
        <div className="relative">
          <h2 className="text-center text-[1.6rem] leading-tight font-black text-forest sm:text-3xl">{e.title}</h2>
          <p className="mx-auto mt-1.5 max-w-sm text-center text-[15px] font-semibold text-cocoa/75">{e.lead}</p>

          {sentToWa && (
            <p role="status" className="mt-4 rounded-[1.4rem_2rem_1.6rem_2.2rem] bg-moss/60 px-5 py-3 text-center text-sm font-extrabold text-forest">
              {e.opened}
            </p>
          )}

          <form noValidate onSubmit={submit} className="mt-5 grid gap-3.5 sm:grid-cols-2 sm:gap-x-4">
            <div>
              <label htmlFor={`${uid}-parent`} className={label}>
                {e.parent} <span className="text-peach-dark">*</span>
              </label>
              <input id={`${uid}-parent`} className={`${field} ${border("parent")}`} value={f.parent} onChange={set("parent")} autoComplete="name" maxLength={80} required {...aria("parent")} />
              {err("parent")}
            </div>
            <div>
              <label htmlFor={`${uid}-child`} className={label}>
                {e.child} <span className="text-peach-dark">*</span>
              </label>
              <input id={`${uid}-child`} className={`${field} ${border("child")}`} value={f.child} onChange={set("child")} autoComplete="off" maxLength={80} required {...aria("child")} />
              {err("child")}
            </div>
            <div>
              <label htmlFor={`${uid}-age`} className={label}>
                {e.age} <span className="text-peach-dark">*</span>
              </label>
              <div className="relative">
                <select id={`${uid}-age`} className={`${field} ${border("age")} appearance-none pr-10`} value={f.age} onChange={set("age")} required {...aria("age")}>
                  <option value="">{e.agePick}</option>
                  {e.ages.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
                <ChevronIcon className="pointer-events-none absolute top-1/2 right-3.5 h-5 w-5 -translate-y-1/2 rotate-90 text-forest" />
              </div>
              {err("age")}
            </div>
            <div>
              <label htmlFor={`${uid}-phone`} className={label}>
                {e.phone} <span className="text-peach-dark">*</span>
              </label>
              <input
                id={`${uid}-phone`}
                type="tel"
                inputMode="tel"
                placeholder="+7 7__ ___ __ __"
                className={`${field} ${border("phone")}`}
                value={f.phone}
                onChange={set("phone")}
                autoComplete="tel"
                maxLength={20}
                required
                {...aria("phone")}
              />
              {err("phone")}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={`${uid}-comment`} className={label}>
                {e.comment} <span className="font-semibold text-cocoa/50">({e.optional})</span>
              </label>
              <textarea id={`${uid}-comment`} rows={2} className={`${field} border-moss resize-none`} value={f.comment} onChange={set("comment")} maxLength={500} />
            </div>

            <p className="flex items-start gap-2 text-[12.5px] leading-snug font-semibold text-cocoa/70 sm:col-span-2">
              <Bunny className="mt-0.5 h-7 w-6 shrink-0" />
              {e.notice}
            </p>

            <button
              type="submit"
              className="btn-bouncy pulse-ring relative inline-flex min-h-14 w-full rounded-[1.6rem_2.4rem_1.8rem_2.6rem] items-center justify-center gap-2.5 bg-leaf-dark px-5 py-3 text-base font-black text-white shadow-[0_12px_24px_-10px_rgba(52,128,30,.9)] hover:bg-leaf-deep sm:col-span-2"
            >
              <WhatsAppIcon className="h-6 w-6 shrink-0" />
              {e.submit}
            </button>
          </form>
        </div>
      </div>
    </Modal>
  );
}
