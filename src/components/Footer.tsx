"use client";

import { sectionIds, site } from "@/config/site";
import { useLang } from "@/lib/i18n";
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "./decor/Icons";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="relative bg-forest text-cream">
      <svg aria-hidden viewBox="0 0 1440 40" preserveAspectRatio="none" className="absolute inset-x-0 -top-[19px] h-5 w-full">
        <path d="M0 40V20C80 0 160 0 240 20s160 20 240 0 160-20 240 0 160 20 240 0 160-20 240 0 160 20 240 0v20z" fill="#2F5A2A" />
      </svg>
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-7 text-center lg:flex-row lg:justify-between lg:px-8 lg:text-left">
        <div>
          <a href="#top" className="text-lg font-black tracking-wide">
            ALTYN <span className="text-sun">URPAQ</span>
          </a>
          <p className="text-sm font-semibold text-cream/75">
            {site.legalName} · {site.hours}
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm font-bold text-cream/85">
          {sectionIds.map((id) => (
            <a key={id} href={`#${id}`} className="hover:text-sun">
              {t.nav[id]}
            </a>
          ))}
        </nav>
        <div className="flex flex-col items-center gap-1 text-sm font-extrabold lg:items-end">
          {[site.phone, site.phone2].map((p) => (
            <a key={p.href} href={p.href} className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-sun">
              <PhoneIcon className="h-4 w-4 text-peach" /> {p.display}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="btn-bouncy blob-a flex h-10 w-10 items-center justify-center bg-leaf text-forest">
            <WhatsAppIcon className="h-5 w-5" />
          </a>
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="btn-bouncy blob-e flex h-10 w-10 items-center justify-center bg-[#DD2A7B]">
            <InstagramIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
      <p className="border-t border-cream/10 py-3 text-center text-xs text-cream/60" suppressHydrationWarning>
        © {new Date().getFullYear()} {site.legalName} · {t.footer.rights}
      </p>
    </footer>
  );
}
