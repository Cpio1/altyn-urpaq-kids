type P = { className?: string };
const base = { "aria-hidden": true, focusable: false, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const WhatsAppIcon = ({ className }: P) => (
  <svg aria-hidden focusable={false} viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.1 5.1 0 001.1 2.7 11.7 11.7 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.7-1.2 2.2 2.2 0 00.2-1.2c-.1-.2-.3-.2-.5-.3z" />
  </svg>
);
export const PhoneIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className}>
    <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z" />
  </svg>
);
export const InstagramIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);
export const PinIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className}>
    <path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);
export const ClockIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const RouteIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className}>
    <circle cx="6" cy="19" r="2.4" />
    <circle cx="18" cy="5" r="2.4" />
    <path d="M8.4 19H16a3.5 3.5 0 000-7H8a3.5 3.5 0 010-7h7.6" />
  </svg>
);
export const ChevronIcon = ({ className, dir = "right" }: P & { dir?: "left" | "right" }) => (
  <svg {...base} strokeWidth={2.6} viewBox="0 0 24 24" className={className} style={{ transform: dir === "left" ? "scaleX(-1)" : undefined }}>
    <path d="M9 5l7 7-7 7" />
  </svg>
);
export const CloseIcon = ({ className }: P) => (
  <svg {...base} strokeWidth={2.6} viewBox="0 0 24 24" className={className}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
export const SoundOnIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className}>
    <path d="M11 5L6 9H2v6h4l5 4z" fill="currentColor" />
    <path d="M15.5 8.5a5 5 0 010 7M19 5a10 10 0 010 14" />
  </svg>
);
export const SoundOffIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className}>
    <path d="M11 5L6 9H2v6h4l5 4z" fill="currentColor" />
    <path d="M22 9l-6 6M16 9l6 6" />
  </svg>
);
export const ExternalIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className}>
    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" />
  </svg>
);
export const ExpandIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className}>
    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
  </svg>
);
export const ShrinkIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" className={className}>
    <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
  </svg>
);
export const PlayIcon = ({ className }: P) => (
  <svg aria-hidden focusable={false} viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M8 5.5v13a1 1 0 001.5.9l10-6.5a1 1 0 000-1.7l-10-6.5A1 1 0 008 5.5z" />
  </svg>
);
export const PauseIcon = ({ className }: P) => (
  <svg aria-hidden focusable={false} viewBox="0 0 24 24" className={className} fill="currentColor">
    <rect x="6" y="5" width="4" height="14" rx="1.4" />
    <rect x="14" y="5" width="4" height="14" rx="1.4" />
  </svg>
);
