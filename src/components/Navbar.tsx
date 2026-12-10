import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';

const NAV_LINKS = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#trayectoria', label: 'Trayectoria' },
  { href: '#contactos', label: 'Contactos' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F6]/92 backdrop-blur-md border-b border-[#E7DFE4]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#inicio"
          className="font-serif text-xl font-semibold tracking-tight text-[#6E1B1A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E1B1A]"
        >
          {HERO_DATA.brandName}
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A3E40]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#6E1B1A] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#6E1B1A] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E1B1A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contactos"
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#6E1B1A] rounded-lg hover:bg-[#571413] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1B1A]"
          >
            Contáctame
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#1F191A] hover:bg-[#EFE9EB] transition-colors focus-visible:outline-2 focus-visible:outline-[#6E1B1A]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Menú móvil"
          className="md:hidden border-t border-[#E7DFE4] bg-[#FAF8F6] px-5 py-4 flex flex-col gap-2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-3 rounded-lg text-sm font-medium text-[#1F191A] hover:bg-[#F3ECEF] transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contactos"
            onClick={() => setMobileOpen(false)}
            className="mt-1 inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-[#6E1B1A] rounded-lg hover:bg-[#571413] transition-colors whitespace-nowrap"
          >
            Contáctame
          </a>
        </nav>
      )}
    </header>
  );
}
