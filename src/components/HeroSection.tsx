import { useState } from 'react';
import { ArrowDownRight, Instagram, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { CONTACT_LINKS, HERO_DATA } from '../data/portfolioData';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="inicio" className="relative overflow-hidden border-b border-[#E7DFE4]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Classic + Modern Editorial Typography */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2"
          >
            <div className="space-y-6">
              <p className="text-xs md:text-sm font-medium text-[#6B5D60] tracking-wide">
                {HERO_DATA.kicker}
              </p>

              <div className="space-y-3">
                <h1 className="text-[clamp(3.25rem,8vw,5.75rem)] font-extrabold tracking-tight leading-[0.94] text-[#6E1B1A]">
                  {HERO_DATA.title}
                </h1>
                <p className="font-serif italic text-2xl md:text-3xl text-[#2D2224]">
                  {HERO_DATA.brandName}
                </p>
              </div>

              <p className="text-base md:text-lg text-[#4A3E40] max-w-xl leading-relaxed">
                {HERO_DATA.tagline}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E7DFE4] flex flex-wrap items-center gap-4">
              <a
                href="#proyectos"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#6E1B1A] text-white text-sm font-semibold hover:bg-[#571413] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1B1A]"
              >
                <span>Explorar</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="#contactos"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white border border-[#D8CCD2] text-[#1F191A] text-sm font-semibold hover:border-[#6E1B1A] hover:text-[#6E1B1A] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1B1A]"
              >
                <span>Redes y contactos</span>
              </a>

              <div className="flex items-center gap-2 ml-auto">
                <a
                  href={CONTACT_LINKS.instagrams[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram @emly0502"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E7DFE4] bg-white text-[#4A3E40] hover:text-[#6E1B1A] hover:border-[#6E1B1A] transition-colors focus-visible:outline-2 focus-visible:outline-[#6E1B1A]"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={CONTACT_LINKS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E7DFE4] bg-white text-[#4A3E40] hover:text-[#6E1B1A] hover:border-[#6E1B1A] transition-colors focus-visible:outline-2 focus-visible:outline-[#6E1B1A]"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Matching-height Editorial Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#E7DFE4] bg-[#EFE9EB]">
              {!imgError ? (
                <img
                  src={HERO_DATA.photoSrc}
                  alt={HERO_DATA.photoAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 bg-gradient-to-br from-[#F5ECF7] to-[#FBF2EB]">
                  <span className="font-serif text-2xl text-[#6E1B1A]">{HERO_DATA.brandName}</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Editorial Marquee Ribbon */}
      <div className="border-t border-[#E7DFE4] bg-white/70 py-3 overflow-hidden" aria-hidden="true">
        <div className="animate-marquee flex items-center gap-8 text-xs font-medium tracking-wide text-[#5C4E51]">
          {[...HERO_DATA.marqueeDisciplines, ...HERO_DATA.marqueeDisciplines].map((item, idx) => (
            <span key={idx} className="flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-[#C86DD7]">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
