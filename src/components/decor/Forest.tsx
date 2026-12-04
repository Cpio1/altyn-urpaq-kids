/* Набор небольших SVG-иллюстраций «Сказочного леса».
 * Все элементы декоративные (aria-hidden) и масштабируются через className. */

type P = { className?: string; style?: React.CSSProperties };
type C = P & { color?: string };

const svgProps = { "aria-hidden": true, focusable: false } as const;

export function Cloud({ className, style, color = "#ffffff" }: C) {
  return (
    <svg {...svgProps} viewBox="0 0 120 60" className={className} style={style}>
      <path
        d="M24 52c-11 0-19-7-19-16s8-15 17-15c2-10 11-17 22-17 9 0 17 5 20 13 3-2 7-3 11-3 11 0 19 8 19 18h1c8 0 15 5 15 11s-7 9-15 9z"
        fill={color}
      />
      <path d="M20 46c6 2 70 3 86 0" stroke="#000" strokeOpacity=".05" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Sun({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 100 100" className={className} style={style}>
      <g className="spin-slow">
        {Array.from({ length: 12 }).map((_, i) => (
          <path
            key={i}
            d="M50 4c3 0 4 8 4 12s-2 5-4 5-4-1-4-5 1-12 4-12z"
            fill="#FFD43B"
            transform={`rotate(${i * 30} 50 50)`}
          />
        ))}
      </g>
      <circle cx="50" cy="50" r="26" fill="#FFD43B" />
      <circle cx="50" cy="50" r="21" fill="#FFDA55" />
      <g className="blink">
        <ellipse cx="42" cy="47" rx="2.6" ry="3.4" fill="#5B3E2A" />
        <ellipse cx="58" cy="47" rx="2.6" ry="3.4" fill="#5B3E2A" />
      </g>
      <path d="M42 56c4 5 12 5 16 0" stroke="#5B3E2A" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <circle cx="36" cy="56" r="3.4" fill="#FF9854" opacity=".7" />
      <circle cx="64" cy="56" r="3.4" fill="#FF9854" opacity=".7" />
    </svg>
  );
}

export function RoundTree({ className, style, color = "#65B849" }: C) {
  return (
    <svg {...svgProps} viewBox="0 0 100 130" className={className} style={style}>
      <path d="M45 128c2-20 2-38 0-56h10c-2 18-2 36 0 56z" fill="#8D5F3C" />
      <path d="M50 92c-6-4-12-6-18-6M50 84c6-5 12-7 18-7" stroke="#8D5F3C" strokeWidth="4" strokeLinecap="round" fill="none" />
      <circle cx="50" cy="44" r="34" fill={color} />
      <circle cx="28" cy="58" r="20" fill={color} />
      <circle cx="72" cy="58" r="20" fill={color} />
      <circle cx="40" cy="34" r="12" fill="#fff" opacity=".18" />
      <circle cx="62" cy="30" r="4" fill="#FF9854" />
      <circle cx="34" cy="60" r="4" fill="#FF9854" />
      <circle cx="70" cy="62" r="4" fill="#FFD43B" />
    </svg>
  );
}

export function PineTree({ className, style, color = "#479A2E" }: C) {
  return (
    <svg {...svgProps} viewBox="0 0 80 130" className={className} style={style}>
      <rect x="35" y="104" width="10" height="24" rx="4" fill="#8D5F3C" />
      <path d="M40 4c14 18 24 30 30 40-6 2-11 2-15 1 9 12 17 24 22 36-8 3-16 3-22 2 7 10 13 18 17 26-16 4-48 4-64 0 4-8 10-16 17-26-6 1-14 1-22-2 5-12 13-24 22-36-4 1-9 1-15-1 6-10 16-22 30-40z" fill={color} />
      <path d="M40 18c-4 10-8 16-14 24M40 48c-5 12-10 18-17 28" stroke="#fff" strokeOpacity=".2" strokeWidth="4" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Leaf({ className, style, color = "#65B849" }: C) {
  return (
    <svg {...svgProps} viewBox="0 0 40 50" className={className} style={style}>
      <path d="M20 48c0-6 0-10 1-14C8 32 2 22 4 6c14 0 26 8 27 22 0 4-2 6-10 6" fill={color} />
      <path d="M21 46C19 30 14 18 8 10" stroke="#fff" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Flower({ className, style, color = "#FF9854", center = "#FFD43B" }: C & { center?: string }) {
  return (
    <svg {...svgProps} viewBox="0 0 50 70" className={className} style={style}>
      <path d="M25 68c0-12 1-22 0-32" stroke="#479A2E" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M25 56c-6-1-10-5-11-10 6 0 10 3 11 10zM25 52c5-2 9-6 9-11-5 1-9 4-9 11z" fill="#65B849" />
      {Array.from({ length: 5 }).map((_, i) => (
        <ellipse key={i} cx="25" cy="13" rx="7" ry="10" fill={color} transform={`rotate(${i * 72} 25 24)`} />
      ))}
      <circle cx="25" cy="24" r="7" fill={center} />
      <circle cx="23" cy="22" r="2" fill="#fff" opacity=".6" />
    </svg>
  );
}

export function Tulip({ className, style, color = "#FFD43B" }: C) {
  return (
    <svg {...svgProps} viewBox="0 0 40 70" className={className} style={style}>
      <path d="M20 68V30" stroke="#479A2E" strokeWidth="3" strokeLinecap="round" />
      <path d="M20 60c-8-2-12-10-12-16 8 2 12 8 12 16zM20 54c7-2 11-8 11-14-7 2-11 7-11 14z" fill="#65B849" />
      <path d="M8 10l6 6 6-12 6 12 6-6c2 14-2 24-12 24S6 24 8 10z" fill={color} />
    </svg>
  );
}

export function Mushroom({ className, style, color = "#FF9854" }: C) {
  return (
    <svg {...svgProps} viewBox="0 0 60 60" className={className} style={style}>
      <path d="M22 30c-1 10-2 18-4 26h24c-2-8-3-16-4-26z" fill="#FFEDC4" />
      <path d="M4 32C4 16 16 6 30 6s26 10 26 26c-8 3-44 3-52 0z" fill={color} />
      <circle cx="18" cy="20" r="4" fill="#FFF8E7" />
      <circle cx="34" cy="14" r="3" fill="#FFF8E7" />
      <circle cx="44" cy="24" r="4.5" fill="#FFF8E7" />
      <circle cx="28" cy="26" r="2.4" fill="#FFF8E7" />
    </svg>
  );
}

export function Sprout({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 50 50" className={className} style={style}>
      <path d="M25 48V24" stroke="#479A2E" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M25 28C14 30 6 22 6 10c12-1 19 6 19 18z" fill="#65B849" />
      <path d="M25 24c2-11 10-17 20-16 0 11-8 17-20 16z" fill="#A3DA86" />
    </svg>
  );
}

export function Grass({ className, style, color = "#65B849" }: C) {
  return (
    <svg {...svgProps} viewBox="0 0 60 30" className={className} style={style}>
      <path d="M2 30C6 20 8 10 6 2c6 8 8 18 8 28zM14 30c2-10 6-18 12-24-2 8-3 16-2 24zM26 30c0-12 3-20 10-28 0 10-1 18 0 28zM38 30c2-8 7-16 14-20-4 6-6 14-6 20zM48 30c2-6 6-10 10-12-2 4-3 8-3 12z" fill={color} />
    </svg>
  );
}

export function Butterfly({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 50 40" className={className} style={style}>
      <path d="M24 20C14 2 2 4 4 14c1 6 8 8 20 6z" fill="#FF9854" />
      <path d="M26 20C36 2 48 4 46 14c-1 6-8 8-20 6z" fill="#FFD43B" />
      <path d="M24 21c-10 2-16 8-12 14 4 4 10-2 12-14z" fill="#FFD43B" />
      <path d="M26 21c10 2 16 8 12 14-4 4-10-2-12-14z" fill="#FF9854" />
      <rect x="23" y="10" width="4" height="22" rx="2" fill="#5B3E2A" />
      <path d="M24 10c-2-4-4-6-6-7M26 10c2-4 4-6 6-7" stroke="#5B3E2A" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Bird({ className, style, color = "#65C7F7" }: C) {
  return (
    <svg {...svgProps} viewBox="0 0 50 36" className={className} style={style}>
      <path d="M6 22c0-10 8-16 18-16 8 0 14 4 16 10l8 2-8 3c-2 8-10 13-18 13-9 0-16-5-16-12z" fill={color} />
      <path d="M14 20c4-8 12-12 18-10-2 8-8 12-18 10z" fill="#fff" opacity=".7" />
      <circle cx="33" cy="15" r="2" fill="#2F3A28" />
      <path d="M40 16l7 2-7 3z" fill="#FFD43B" />
    </svg>
  );
}

export function Ladybug({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 30 30" className={className} style={style}>
      <circle cx="15" cy="8" r="5" fill="#3B2E25" />
      <ellipse cx="15" cy="18" rx="11" ry="10" fill="#F2654A" />
      <path d="M15 8v20" stroke="#3B2E25" strokeWidth="1.6" />
      <circle cx="10" cy="15" r="2" fill="#3B2E25" />
      <circle cx="20" cy="15" r="2" fill="#3B2E25" />
      <circle cx="10" cy="22" r="1.6" fill="#3B2E25" />
      <circle cx="20" cy="22" r="1.6" fill="#3B2E25" />
    </svg>
  );
}

/* ---------------- Зверята ---------------- */

export function Bunny({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 70 90" className={className} style={style}>
      <g className="sway" style={{ transformOrigin: "26px 40px" }}>
        <ellipse cx="25" cy="22" rx="7" ry="20" fill="#F4EEE6" transform="rotate(-10 25 22)" />
        <ellipse cx="25" cy="23" rx="3.2" ry="14" fill="#FFB7AE" transform="rotate(-10 25 23)" />
      </g>
      <ellipse cx="45" cy="22" rx="7" ry="20" fill="#F4EEE6" transform="rotate(12 45 22)" />
      <ellipse cx="45" cy="23" rx="3.2" ry="14" fill="#FFB7AE" transform="rotate(12 45 23)" />
      <ellipse cx="35" cy="70" rx="22" ry="18" fill="#F4EEE6" />
      <circle cx="35" cy="48" r="17" fill="#FBF7F1" />
      <g className="blink">
        <circle cx="29" cy="46" r="2.4" fill="#3B2E25" />
        <circle cx="41" cy="46" r="2.4" fill="#3B2E25" />
      </g>
      <path d="M33 52h4l-2 2.4z" fill="#FF9854" />
      <path d="M35 54c-1 3-4 3-5 1M35 54c1 3 4 3 5 1" stroke="#3B2E25" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      <circle cx="25" cy="53" r="3" fill="#FFB7AE" />
      <circle cx="45" cy="53" r="3" fill="#FFB7AE" />
      <ellipse cx="27" cy="86" rx="7" ry="4" fill="#EDE4D8" />
      <ellipse cx="43" cy="86" rx="7" ry="4" fill="#EDE4D8" />
      <ellipse cx="35" cy="72" rx="10" ry="9" fill="#FFFFFF" />
    </svg>
  );
}

export function Hedgehog({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 80 56" className={className} style={style}>
      <path d="M8 46c-4-8-2-18 4-24l-2-8 8 3 4-9 6 7 6-9 5 8 7-7 3 9 8-5 1 9 8-2-3 8c6 6 7 14 5 20z" fill="#8D5F3C" />
      <path d="M50 30c10 0 20 6 24 14 2 4-2 6-6 6H50c-6 0-10-4-10-10s4-10 10-10z" fill="#F3D6B8" />
      <circle cx="74" cy="44" r="3.4" fill="#3B2E25" />
      <circle cx="60" cy="38" r="2.4" fill="#3B2E25" className="blink" />
      <circle cx="58" cy="45" r="3" fill="#FF9854" opacity=".7" />
      <ellipse cx="22" cy="52" rx="7" ry="3.4" fill="#5B3E2A" />
      <ellipse cx="52" cy="52" rx="7" ry="3.4" fill="#5B3E2A" />
      <circle cx="26" cy="24" r="4" fill="#FF9854" />
      <path d="M26 20c1-2 2-3 4-3" stroke="#479A2E" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Fox({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 80 80" className={className} style={style}>
      <path d="M54 64c10 2 22-6 22-18-8 4-14 4-20 2z" fill="#FF9854" />
      <path d="M68 50c4-2 7-4 8-4 0 4-2 8-6 10z" fill="#FFF8E7" />
      <ellipse cx="38" cy="62" rx="18" ry="15" fill="#FF8B45" />
      <ellipse cx="38" cy="66" rx="9" ry="10" fill="#FFF8E7" />
      <path d="M14 14l10 14h28l10-14c2 14 0 30-10 38-6 4-22 4-28 0C14 44 12 28 14 14z" fill="#FF8B45" />
      <path d="M18 20l6 8M58 20l-6 8" stroke="#5B3E2A" strokeWidth="3" strokeLinecap="round" />
      <path d="M16 36c6 0 14 4 22 14 8-10 16-14 22-14-2 10-10 18-22 18S18 46 16 36z" fill="#FFF8E7" />
      <g className="blink">
        <circle cx="29" cy="36" r="2.6" fill="#3B2E25" />
        <circle cx="47" cy="36" r="2.6" fill="#3B2E25" />
      </g>
      <ellipse cx="38" cy="47" rx="3.4" ry="2.6" fill="#3B2E25" />
    </svg>
  );
}

export function Owl({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 64 80" className={className} style={style}>
      <path d="M10 10l10 8h24l10-8c4 14 4 22 4 34 0 20-12 32-26 32S6 64 6 44c0-12 0-20 4-34z" fill="#A9774E" />
      <ellipse cx="32" cy="56" rx="16" ry="18" fill="#F3D6B8" />
      <path d="M22 50c2 2 4 2 6 0M30 56c2 2 4 2 6 0M38 50c2 2 4 2 6 0M26 64c2 2 4 2 6 0M34 64c2 2 4 2 6 0" stroke="#D2A780" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <circle cx="22" cy="32" r="10" fill="#FFF8E7" />
      <circle cx="42" cy="32" r="10" fill="#FFF8E7" />
      <g className="blink">
        <circle cx="23" cy="33" r="5" fill="#3B2E25" />
        <circle cx="41" cy="33" r="5" fill="#3B2E25" />
        <circle cx="24.5" cy="31" r="1.6" fill="#fff" />
        <circle cx="42.5" cy="31" r="1.6" fill="#fff" />
      </g>
      <path d="M29 40l3 6 3-6z" fill="#FFD43B" />
      <path d="M6 40c-4 10-2 20 4 24 2-8 2-16-4-24zM58 40c4 10 2 20-4 24-2-8-2-16 4-24z" fill="#8D5F3C" />
    </svg>
  );
}

export function Chick({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 80 84" className={className} style={style}>
      <path d="M34 8c2-6 8-6 8 0 4-4 8 0 4 4" stroke="#F2B200" strokeWidth="3" strokeLinecap="round" fill="none" />
      <ellipse cx="40" cy="44" rx="28" ry="30" fill="#FFD43B" />
      <ellipse cx="40" cy="50" rx="18" ry="20" fill="#FFDA55" />
      <path d="M12 46c-8 0-10 8-6 12 6 0 10-4 10-10z" fill="#FAC21C" className="sway" />
      <path d="M68 46c8 0 10 8 6 12-6 0-10-4-10-10z" fill="#FAC21C" />
      <g className="blink">
        <circle cx="31" cy="34" r="3.2" fill="#3B2E25" />
        <circle cx="49" cy="34" r="3.2" fill="#3B2E25" />
        <circle cx="32" cy="33" r="1" fill="#fff" />
        <circle cx="50" cy="33" r="1" fill="#fff" />
      </g>
      <path d="M34 41l6-3 6 3-6 5z" fill="#FF9854" />
      <circle cx="25" cy="42" r="3.6" fill="#FF9854" opacity=".6" />
      <circle cx="55" cy="42" r="3.6" fill="#FF9854" opacity=".6" />
      <path d="M8 64c6 6 8 2 12 6 4-4 8 2 12-2 4 4 8-2 12 2 4-4 8 2 12-2 4 4 8 0 14-4 0 10-14 18-32 18S8 74 8 64z" fill="#FFF8E7" stroke="#E9DCC3" strokeWidth="1.5" />
      <path d="M30 76v6M50 76v6" stroke="#F2B200" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Squirrel({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 80 80" className={className} style={style}>
      <path d="M50 70c22 0 28-22 20-38-6-12-20-12-22-2 10-2 14 8 10 16-4 8-14 10-16 24z" fill="#F5803D" />
      <path d="M58 30c6 0 10 6 8 12" stroke="#FFBE90" strokeWidth="3" strokeLinecap="round" fill="none" />
      <ellipse cx="34" cy="58" rx="16" ry="18" fill="#FF9155" />
      <ellipse cx="32" cy="62" rx="8" ry="11" fill="#FFE6CC" />
      <circle cx="30" cy="32" r="15" fill="#FF9155" />
      <path d="M20 22l-2-10 8 6zM38 20l4-9 2 10z" fill="#F5803D" />
      <circle cx="25" cy="31" r="2.4" fill="#3B2E25" className="blink" />
      <circle cx="35" cy="31" r="2.4" fill="#3B2E25" className="blink" />
      <ellipse cx="30" cy="37" rx="2.4" ry="1.8" fill="#3B2E25" />
      <ellipse cx="26" cy="56" rx="6" ry="5" fill="#8D5F3C" />
      <path d="M22 52c2-3 6-3 8 0" stroke="#5B3E2A" strokeWidth="2" fill="none" />
    </svg>
  );
}

/* ---------------- Еда ---------------- */

export function Porridge({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 80 70" className={className} style={style}>
      <path d="M30 14c-4-4 4-6 0-10M42 14c-4-4 4-6 0-10M54 14c-4-4 4-6 0-10" stroke="#C9B9A2" strokeWidth="2.4" strokeLinecap="round" fill="none" className="bob" />
      <ellipse cx="40" cy="32" rx="32" ry="9" fill="#FFEDC4" />
      <circle cx="30" cy="30" r="4" fill="#FF9854" />
      <circle cx="44" cy="28" r="3.4" fill="#65C7F7" />
      <circle cx="52" cy="32" r="3.4" fill="#F2654A" />
      <path d="M8 32c0 18 14 30 32 30s32-12 32-30c-10 5-54 5-64 0z" fill="#65C7F7" />
      <path d="M14 42c10 4 42 4 52 0" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".6" />
      <path d="M28 62h24v4H28z" fill="#35AAE6" />
    </svg>
  );
}

export function Fruits({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 80 70" className={className} style={style}>
      <circle cx="52" cy="42" r="20" fill="#FFA635" />
      <circle cx="46" cy="36" r="4" fill="#fff" opacity=".35" />
      <path d="M52 22c2-4 6-6 10-6-2 4-6 6-10 6z" fill="#65B849" />
      <path d="M28 22c-12 0-20 10-20 22s8 22 18 22c3 0 4-2 6-2s3 2 6 2c10 0 16-12 16-22 0-12-8-22-18-20-2 0-3 1-4 1s-2-3-4-3z" fill="#F2654A" />
      <path d="M30 22c0-6 2-10 6-12" stroke="#8D5F3C" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M33 14c6-4 12-2 14 2-6 2-10 2-14-2z" fill="#65B849" />
      <ellipse cx="20" cy="36" rx="4" ry="6" fill="#fff" opacity=".3" />
    </svg>
  );
}

export function Soup({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 80 70" className={className} style={style}>
      <path d="M58 8l-10 22" stroke="#C9B9A2" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="40" cy="30" rx="32" ry="9" fill="#FFA635" />
      <circle cx="28" cy="29" r="3.4" fill="#65B849" />
      <circle cx="40" cy="31" r="3" fill="#F2654A" />
      <circle cx="50" cy="28" r="3" fill="#65B849" />
      <path d="M8 30c0 18 14 30 32 30s32-12 32-30c-10 5-54 5-64 0z" fill="#FF9854" />
      <path d="M8 30c-4 0-6 4-4 8M72 30c4 0 6 4 4 8" stroke="#FF9854" strokeWidth="4" strokeLinecap="round" fill="none" />
      <circle cx="26" cy="44" r="3" fill="#FFF8E7" opacity=".8" />
      <circle cx="40" cy="48" r="3" fill="#FFF8E7" opacity=".8" />
      <circle cx="54" cy="44" r="3" fill="#FFF8E7" opacity=".8" />
      <ellipse cx="40" cy="62" rx="22" ry="4" fill="#EE7A35" />
    </svg>
  );
}

export function MilkCookie({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 80 70" className={className} style={style}>
      <path d="M14 10h26l-3 54H17z" fill="#FFFFFF" stroke="#B0E2FB" strokeWidth="3" />
      <path d="M15 24h24l-2 40H17z" fill="#E6F5FD" />
      <path d="M15 24c6 3 18 3 24 0" stroke="#B0E2FB" strokeWidth="2" fill="none" />
      <circle cx="56" cy="46" r="18" fill="#E0A96B" />
      <circle cx="56" cy="46" r="14" fill="#E9BB80" />
      <circle cx="50" cy="40" r="2.4" fill="#6B4A2B" />
      <circle cx="60" cy="42" r="2" fill="#6B4A2B" />
      <circle cx="54" cy="52" r="2.2" fill="#6B4A2B" />
      <circle cx="63" cy="51" r="1.8" fill="#6B4A2B" />
    </svg>
  );
}

export function DinnerPlate({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 80 70" className={className} style={style}>
      <ellipse cx="40" cy="40" rx="34" ry="24" fill="#FFFFFF" stroke="#D9C6F6" strokeWidth="4" />
      <ellipse cx="40" cy="40" rx="24" ry="16" fill="#FFEDC4" />
      <ellipse cx="32" cy="40" rx="11" ry="7" fill="#C98552" />
      <path d="M48 34c4-2 8 0 9 3-4 1-7 0-9-3zM47 42c4-1 8 1 8 4-4 1-7-1-8-4z" fill="#65B849" />
      <circle cx="50" cy="48" r="3" fill="#F2654A" />
      <path d="M6 10v14M2 10v10c0 4 8 4 8 0V10" stroke="#B0A08A" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M6 24v20" stroke="#B0A08A" strokeWidth="3" strokeLinecap="round" />
      <path d="M74 10c-4 4-4 12 0 14v20" stroke="#B0A08A" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/* ---------------- Кружки ---------------- */

export function DanceIcon({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 90 90" className={className} style={style}>
      <path d="M10 70c10-20 30-28 50-22" stroke="#FF9854" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M8 56c14-14 34-18 52-10" stroke="#FFD43B" strokeWidth="4" strokeLinecap="round" fill="none" />
      <circle cx="56" cy="16" r="9" fill="#F3D6B8" />
      <path d="M48 12c2-6 12-8 16-2" stroke="#5B3E2A" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M56 26c-8 10-10 18-10 22h20c0-6-2-14-10-22z" fill="#FF9854" />
      <path d="M44 48c-4 4-6 8-4 10 10 2 22 2 32 0 2-2 0-6-4-10z" fill="#FFB7AE" />
      <path d="M52 30L36 22M60 30l16-12" stroke="#F3D6B8" strokeWidth="4" strokeLinecap="round" />
      <path d="M52 58l-4 22M62 58l10 18" stroke="#F3D6B8" strokeWidth="4" strokeLinecap="round" />
      <path d="M20 22v12a4 4 0 11-2-3V20l10-3v12a4 4 0 11-2-3V20" fill="#65B849" />
    </svg>
  );
}

export function TaekwondoIcon({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 90 90" className={className} style={style}>
      <circle cx="34" cy="18" r="9" fill="#F3D6B8" />
      <path d="M26 14c2-6 14-6 16 0" stroke="#3B2E25" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M24 30c4-2 16-2 20 0l2 22H22z" fill="#FFFFFF" stroke="#D9D2C5" strokeWidth="1.6" />
      <path d="M34 30l-4 10M34 30l4 10" stroke="#D9D2C5" strokeWidth="1.6" />
      <rect x="21" y="44" width="26" height="5" rx="2" fill="#3B2E25" />
      <path d="M36 49l-3 10M38 49l3 9" stroke="#3B2E25" strokeWidth="3" strokeLinecap="round" />
      <path d="M44 34l14-8" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
      <circle cx="60" cy="25" r="4" fill="#F3D6B8" />
      <path d="M24 34l-10 8" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
      <path d="M28 52l-4 28" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
      <path d="M40 52l28 2" stroke="#FFFFFF" strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="74" cy="54" rx="5" ry="4" fill="#F3D6B8" />
      <path d="M78 42c4 4 6 10 4 16M82 36c6 6 8 16 4 26" stroke="#65B849" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function ArtIcon({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 90 90" className={className} style={style}>
      <path d="M44 8C22 8 6 24 6 44s14 36 34 36c8 0 10-6 6-12-3-5 0-10 6-10h10c10 0 18-6 18-18C80 22 64 8 44 8z" fill="#FFEDC4" stroke="#E9C995" strokeWidth="2" />
      <circle cx="28" cy="30" r="7" fill="#F2654A" />
      <circle cx="46" cy="22" r="7" fill="#FFD43B" />
      <circle cx="64" cy="32" r="7" fill="#65B849" />
      <circle cx="22" cy="50" r="7" fill="#65C7F7" />
      <circle cx="30" cy="66" r="5" fill="#B18AE8" />
      <path d="M86 12L58 52" stroke="#8D5F3C" strokeWidth="5" strokeLinecap="round" />
      <path d="M60 48c-6 2-8 8-6 14 6 0 10-4 10-10z" fill="#FF9854" />
    </svg>
  );
}

export function AbacusIcon({ className, style }: P) {
  const rows = [
    { y: 24, c: "#F2654A", n: [0, 1, 2, 6] },
    { y: 40, c: "#FFD43B", n: [0, 4, 5, 6] },
    { y: 56, c: "#65B849", n: [0, 1, 5, 6] },
    { y: 72, c: "#65C7F7", n: [0, 1, 2, 3] },
  ];
  return (
    <svg {...svgProps} viewBox="0 0 90 90" className={className} style={style}>
      <rect x="6" y="10" width="78" height="74" rx="14" fill="#C98552" />
      <rect x="13" y="16" width="64" height="62" rx="8" fill="#FFEDC4" />
      {rows.map((r) => (
        <g key={r.y}>
          <path d={`M13 ${r.y}h64`} stroke="#B0A08A" strokeWidth="2" />
          {r.n.map((i) => (
            <ellipse key={i} cx={20 + i * 8.4} cy={r.y} rx="4.6" ry="5.4" fill={r.c} />
          ))}
        </g>
      ))}
    </svg>
  );
}

/* ---------------- Документы ---------------- */

export function FolderIcon({ className, style, color = "#FFD43B" }: C) {
  return (
    <svg {...svgProps} viewBox="0 0 80 64" className={className} style={style}>
      <path d="M4 12c0-4 3-7 7-7h18l7 7h33c4 0 7 3 7 7v36c0 4-3 7-7 7H11c-4 0-7-3-7-7z" fill={color} />
      <rect x="14" y="16" width="44" height="30" rx="4" fill="#FFFFFF" transform="rotate(-6 36 31)" />
      <path d="M20 24h28M20 31h22M20 38h26" stroke="#D9D2C5" strokeWidth="2.4" strokeLinecap="round" transform="rotate(-6 36 31)" />
      <path d="M4 26c0-4 3-6 7-6h58c4 0 7 2 7 6v29c0 4-3 7-7 7H11c-4 0-7-3-7-7z" fill={color} />
      <path d="M4 26c0-4 3-6 7-6h58c4 0 7 2 7 6" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
      <circle cx="40" cy="42" r="6" fill="#fff" opacity=".55" />
    </svg>
  );
}

export function FileIcon({ className, style, color = "#65B849" }: C) {
  return (
    <svg {...svgProps} viewBox="0 0 56 68" className={className} style={style}>
      <path d="M6 8c0-3 3-6 6-6h24l16 16v40c0 3-3 6-6 6H12c-3 0-6-3-6-6z" fill="#FFFFFF" stroke={color} strokeWidth="3" />
      <path d="M36 2v12c0 2 2 4 4 4h12" fill="none" stroke={color} strokeWidth="3" />
      <path d="M15 30h26M15 38h20M15 46h24" stroke={color} strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/* ---------------- Наш день ---------------- */

/** Дверь домика-дерева: приём детей */
export function DoorIcon({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 80 70" className={className} style={style}>
      <circle cx="40" cy="30" r="27" fill="#65B849" />
      <circle cx="20" cy="38" r="14" fill="#7FC463" />
      <circle cx="60" cy="38" r="14" fill="#52AA36" />
      <path d="M26 66V42a14 14 0 0128 0v24z" fill="#8D5F3C" />
      <path d="M31 66V43a9 9 0 0118 0v23z" fill="#FFD43B" />
      <circle cx="44" cy="54" r="2" fill="#8D5F3C" />
      <path d="M14 66h52" stroke="#65B849" strokeWidth="4" strokeLinecap="round" />
      <circle cx="18" cy="22" r="3" fill="#F2654A" />
      <circle cx="62" cy="20" r="3" fill="#FFD43B" />
    </svg>
  );
}

/** Ребёнок с поднятыми руками: зарядка */
export function ExerciseIcon({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 80 70" className={className} style={style}>
      <circle cx="40" cy="15" r="9" fill="#F3D6B8" />
      <path d="M32 12c2-7 14-7 16 0" stroke="#5B3E2A" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M31 28c3-3 15-3 18 0l2 18H29z" fill="#65C7F7" />
      <path d="M32 30L18 12M48 30l14-18" stroke="#F3D6B8" strokeWidth="5" strokeLinecap="round" />
      <path d="M35 46l-8 18M45 46l8 18" stroke="#3B6EA5" strokeWidth="6" strokeLinecap="round" />
      <path d="M10 8l4 4M70 8l-4 4M8 20h5M72 20h-5" stroke="#FFD43B" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="40" cy="66" rx="22" ry="3" fill="#65B849" opacity=".35" />
    </svg>
  );
}

/** Книжка с буквами: развивающие занятия */
export function BookIcon({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 80 70" className={className} style={style}>
      <path d="M40 18c-8-6-20-8-32-6v46c12-2 24 0 32 6z" fill="#FFFFFF" stroke="#65B849" strokeWidth="3" strokeLinejoin="round" />
      <path d="M40 18c8-6 20-8 32-6v46c-12-2-24 0-32 6z" fill="#FFFFFF" stroke="#FF9854" strokeWidth="3" strokeLinejoin="round" />
      <path d="M16 26c6-1 12 0 17 2M16 34c6-1 12 0 17 2M16 42c6-1 12 0 17 2" stroke="#A3DA86" strokeWidth="2.6" strokeLinecap="round" />
      <text x="50" y="46" fontSize="20" fontWeight="900" fill="#FF9854" fontFamily="Nunito, sans-serif">А</text>
      <circle cx="62" cy="26" r="4" fill="#FFD43B" />
      <path d="M40 18v46" stroke="#D9C6A2" strokeWidth="2" />
    </svg>
  );
}

/** Сапожки и деревце: прогулка */
export function WalkIcon({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 80 70" className={className} style={style}>
      <circle cx="58" cy="22" r="16" fill="#65B849" />
      <circle cx="68" cy="30" r="9" fill="#52AA36" />
      <path d="M56 66V34h5v32z" fill="#8D5F3C" />
      <path d="M12 34h12v18c0 2 2 3 4 3h6c3 0 4 3 4 6v3H12z" fill="#FF9854" />
      <path d="M28 40h10v12c0 2 2 3 4 3h4c3 0 4 3 4 6v3H28z" fill="#FFD43B" />
      <path d="M12 38h12M28 44h10" stroke="#fff" strokeWidth="2.4" opacity=".7" />
      <path d="M4 67h72" stroke="#65B849" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Месяц и звёзды: дневной сон */
export function MoonIcon({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 80 70" className={className} style={style}>
      <path d="M46 8a26 26 0 1018 44A22 22 0 0146 8z" fill="#FFD43B" />
      <circle cx="30" cy="34" r="3" fill="#F2B200" opacity=".6" />
      <circle cx="38" cy="48" r="2" fill="#F2B200" opacity=".6" />
      <path d="M62 10l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#B18AE8" />
      <path d="M70 34l1.5 3.5 3.5 1.5-3.5 1.5L70 44l-1.5-3.5L65 39l3.5-1.5z" fill="#65C7F7" />
      <text x="54" y="64" fontSize="13" fontWeight="900" fill="#8457CF" fontFamily="Nunito, sans-serif">z z</text>
    </svg>
  );
}

/** Мячик и кубик: игры и кружки */
export function ToysIcon({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 80 70" className={className} style={style}>
      <rect x="40" y="28" width="32" height="32" rx="6" fill="#B18AE8" transform="rotate(8 56 44)" />
      <text x="49" y="53" fontSize="20" fontWeight="900" fill="#fff" fontFamily="Nunito, sans-serif" transform="rotate(8 56 44)">5</text>
      <circle cx="26" cy="42" r="20" fill="#F2654A" />
      <path d="M6 42h40M26 22c-8 6-8 34 0 40M26 22c8 6 8 34 0 40" stroke="#FFF8E7" strokeWidth="3" fill="none" />
      <path d="M54 6l3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6L45 13l6-1z" fill="#FFD43B" />
    </svg>
  );
}

/** Домик с сердечком: уход домой */
export function HomeIcon({ className, style }: P) {
  return (
    <svg {...svgProps} viewBox="0 0 80 70" className={className} style={style}>
      <path d="M10 34L40 8l30 26" fill="#F2654A" />
      <path d="M8 36L40 8l32 28" stroke="#C8402B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M16 34h48v30H16z" fill="#FFEDC4" />
      <path d="M34 64V48a6 6 0 0112 0v16z" fill="#8D5F3C" />
      <path d="M26 42c0-3 4-4 5-1 1-3 5-2 5 1 0 3-5 6-5 6s-5-3-5-6z" fill="#F2654A" />
      <rect x="48" y="40" width="10" height="10" rx="2" fill="#65C7F7" />
      <path d="M6 66h68" stroke="#65B849" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
