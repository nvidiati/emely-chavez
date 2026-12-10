import { Instagram, Mail, MessageCircle } from 'lucide-react';
import { CONTACT_LINKS, HERO_DATA } from '../data/portfolioData';

export function FooterBanner() {
  return (
    <footer className="bg-gradient-to-br from-[#EDA86E] via-[#E59252] to-[#DA7B3B] text-[#6E1B1A]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-3">
            <h2 className="text-[clamp(2.75rem,7vw,5.25rem)] font-extrabold tracking-tight leading-none text-[#6E1B1A]">
              ¡Bendiciones!
            </h2>
            <p className="text-sm font-medium text-[#4A1211]">
              {HERO_DATA.brandName} · {HERO_DATA.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={CONTACT_LINKS.instagrams[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/85 text-[#4A1211] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6E1B1A]"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>{CONTACT_LINKS.instagrams[0].handle}</span>
            </a>
            <a
              href={CONTACT_LINKS.instagrams[1].url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/85 text-[#4A1211] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6E1B1A]"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>{CONTACT_LINKS.instagrams[1].handle}</span>
            </a>
            <a
              href={CONTACT_LINKS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/85 text-[#4A1211] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6E1B1A]"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
            <a
              href={`mailto:${CONTACT_LINKS.email}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#6E1B1A] text-white text-xs font-semibold hover:bg-[#571413] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Correo</span>
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#6E1B1A]/20 flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-[#4A1211]">
          <span>© 2026 {HERO_DATA.brandName}</span>
          <span>República Dominicana</span>
        </div>
      </div>
    </footer>
  );
}
