import { Leaf } from "./decor/Forest";

type Props = {
  title: string;
  lead?: string;
  align?: "center" | "left" | "responsive";
  accent?: string;
  className?: string;
  id?: string;
};

/** Заголовок раздела с листочками и волнистым подчёркиванием. */
export function SectionTitle({ title, lead, align = "center", accent = "#65B849", className = "", id }: Props) {
  const box = align === "center" ? "text-center" : align === "left" ? "text-left" : "text-center lg:text-left";
  const leadPos = align === "center" ? "mx-auto" : align === "left" ? "" : "mx-auto lg:mx-0";
  return (
    <div className={`${box} ${className}`}>
      <h2 id={id} className="title-lg relative inline-flex items-center gap-2 font-black text-forest">
        <Leaf className="sway h-6 w-5 shrink-0 lg:h-7 lg:w-6" color={accent} />
        <span className="relative">
          {title}
          <svg aria-hidden viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-2.5 w-full">
            <path d="M2 8c20-8 30 4 50-2s30-6 48 0 32 6 50-2 30 4 48 0" stroke={accent} strokeWidth="4" fill="none" strokeLinecap="round" />
          </svg>
        </span>
        <Leaf className="sway-alt h-6 w-5 shrink-0 -scale-x-100 lg:h-7 lg:w-6" color="#FFD43B" />
      </h2>
      {lead && <p className={`lead mt-3 font-semibold text-cocoa/80 ${leadPos} max-w-xl`}>{lead}</p>}
    </div>
  );
}
