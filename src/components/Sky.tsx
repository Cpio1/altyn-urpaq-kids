import { Cloud } from "./decor/Forest";

type CloudSpec = { top: string; left: string; w: string; color: string; slow?: boolean; hideMobile?: boolean; opacity?: number };

/** Слой маленьких разноцветных облаков на фоне секции. */
export function Sky({ clouds }: { clouds: CloudSpec[] }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {clouds.map((c, i) => (
        <div
          key={i}
          className={`absolute ${c.slow ? "drift-slow" : "drift"} ${c.hideMobile ? "hidden lg:block" : ""}`}
          style={{ top: c.top, left: c.left, width: c.w, opacity: c.opacity ?? 1 }}
        >
          <Cloud color={c.color} className="h-auto w-full" />
        </div>
      ))}
    </div>
  );
}

/** Волнистый разделитель между секциями. */
export function Wave({ color, flip = false, className = "" }: { color: string; flip?: boolean; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute left-0 h-6 w-full lg:h-10 ${flip ? "top-0 rotate-180" : "bottom-0"} ${className}`}
    >
      <path d="M0 30c120-28 240-28 360 0s240 28 360 0 240-28 360 0 240 28 360 0v30H0z" fill={color} />
    </svg>
  );
}
