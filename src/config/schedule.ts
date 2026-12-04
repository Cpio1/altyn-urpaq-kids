import type { Localized } from "./site";

/* ---------------------------------------------------------------
 * РАСПОРЯДОК ДНЯ (раздел «Наш день»)
 * -------------------------------------------------------------
 * time — время в свободной форме, например "08:00–08:30".
 *        Пока null — время не показывается (точное расписание ещё не предоставлено).
 * Порядок в массиве = порядок на тропинке.
 * icon  — иллюстрация из набора: door, exercise, porridge, book, fruits, walk,
 *         soup, moon, cookie, toys, plate, home.
 * ------------------------------------------------------------- */

export type ScheduleIcon = "door" | "exercise" | "porridge" | "book" | "fruits" | "walk" | "soup" | "moon" | "cookie" | "toys" | "plate" | "home";

export type ScheduleItem = { key: string; icon: ScheduleIcon; title: Localized; time: string | null };

export const schedule: ScheduleItem[] = [
  { key: "arrival", icon: "door", title: { ru: "Приём детей", kz: "Балаларды қабылдау" }, time: null },
  { key: "exercise", icon: "exercise", title: { ru: "Утренняя гимнастика", kz: "Таңғы жаттығу" }, time: null },
  { key: "breakfast", icon: "porridge", title: { ru: "Завтрак", kz: "Таңғы ас" }, time: null },
  { key: "lessons", icon: "book", title: { ru: "Развивающие занятия", kz: "Дамытушы сабақтар" }, time: null },
  { key: "vitamin", icon: "fruits", title: { ru: "Витаминный завтрак", kz: "Витаминді таңғы ас" }, time: null },
  { key: "walk", icon: "walk", title: { ru: "Прогулка", kz: "Серуен" }, time: null },
  { key: "lunch", icon: "soup", title: { ru: "Обед", kz: "Түскі ас" }, time: null },
  { key: "nap", icon: "moon", title: { ru: "Дневной сон", kz: "Түскі ұйқы" }, time: null },
  { key: "snack", icon: "cookie", title: { ru: "Полдник", kz: "Бесін ас" }, time: null },
  { key: "play", icon: "toys", title: { ru: "Игры и кружки", kz: "Ойындар мен үйірмелер" }, time: null },
  { key: "dinner", icon: "plate", title: { ru: "Ужин", kz: "Кешкі ас" }, time: null },
  { key: "home", icon: "home", title: { ru: "Уход домой", kz: "Үйге қайту" }, time: null },
];
