import { ArrowUpRight, Send } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

interface ServicesSectionProps {
  onJumpToChapter: (chapterId: string) => void;
  onSelectServiceForContact: (serviceTitle: string) => void;
}

export function ServicesSection({
  onJumpToChapter,
  onSelectServiceForContact,
}: ServicesSectionProps) {
  return (
    <section id="servicios" className="py-16 md:py-24 border-b border-[#E7DFE4] bg-white">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#6B5D60]">
              Especialidades · Trabajo independiente
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-[#1F191A]">
              Servicios
            </h2>
          </div>
          <p className="text-sm text-[#5C4E51] max-w-md">
            Selecciona cualquier servicio para explorar ejemplos reales o iniciar una conversación
            directa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between p-6 md:p-8 rounded-2xl bg-[#FAF8F6] border border-[#E7DFE4] hover:border-[#C86DD7] transition-colors duration-150"
            >
              <div className="space-y-3">
                <p className="text-xs font-medium text-[#6B5D60]">{service.tools}</p>
                <h3 className="font-serif text-xl md:text-2xl font-semibold text-[#1F191A]">
                  <span className="font-mono tabular-nums text-base text-[#6E1B1A] mr-2">
                    {service.indexLabel}.
                  </span>
                  {service.title}
                </h3>
                <p className="text-sm md:text-[15px] leading-relaxed text-[#4A3E40]">
                  {service.summary}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E7DFE4] flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onJumpToChapter(service.linkedChapterId)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-[#D8CCD2] text-xs font-semibold text-[#1F191A] hover:border-[#6E1B1A] hover:text-[#6E1B1A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6E1B1A]"
                >
                  <span>Ver muestras</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectServiceForContact(service.title)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#6E1B1A] text-white text-xs font-semibold hover:bg-[#571413] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6E1B1A]"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Consultar</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
