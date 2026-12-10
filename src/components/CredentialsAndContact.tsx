import { useState } from 'react';
import { Check, Copy, ExternalLink, Instagram, Mail, MessageCircle, Send } from 'lucide-react';
import {
  CONTACT_LINKS,
  EDUCATION,
  EXPERIENCES,
  SERVICES,
  SKILLS,
} from '../data/portfolioData';

interface CredentialsAndContactProps {
  selectedService: string;
  onServiceChange: (serviceTitle: string) => void;
}

export function CredentialsAndContact({
  selectedService,
  onServiceChange,
}: CredentialsAndContactProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [visitorName, setVisitorName] = useState('');
  const [messageText, setMessageText] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_LINKS.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_LINKS.email}`;
    }
  };

  const buildComposedText = () => {
    const greeting = visitorName.trim()
      ? `Hola Emely, soy ${visitorName.trim()}.`
      : 'Hola Emely.';
    const topic = selectedService ? ` Me interesa consultar sobre: ${selectedService}.` : '';
    const extra = messageText.trim() ? `\n\n${messageText.trim()}` : '';
    return `${greeting}${topic}${extra}`;
  };

  const whatsappHref = `${CONTACT_LINKS.whatsappUrl}?text=${encodeURIComponent(buildComposedText())}`;
  const mailtoHref = `mailto:${CONTACT_LINKS.email}?subject=${encodeURIComponent(
    selectedService ? `Consulta: ${selectedService}` : 'Contacto desde portafolio'
  )}&body=${encodeURIComponent(buildComposedText())}`;

  return (
    <section id="trayectoria" className="py-16 md:py-24 border-b border-[#E7DFE4]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-12">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#6B5D60]">
            Resumen profesional · Formación y contacto
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-[#1F191A]">
            Trayectoria y contactos
          </h2>
        </div>

        {/* 4-Column Grid matching Emely's Canva Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {/* Card 1: Experiencia */}
          <div className="rounded-2xl p-6 bg-[#F5ECF7] border border-[#E4D1EA] flex flex-col justify-between">
            <div className="space-y-5">
              <h3 className="font-serif text-2xl font-semibold text-[#1F191A]">Experiencia</h3>
              <ul className="space-y-4">
                {EXPERIENCES.map((exp, idx) => (
                  <li
                    key={`${exp.role}-${idx}`}
                    className="pb-3.5 border-b border-[#DFC9E6] last:border-b-0 last:pb-0"
                  >
                    <p className="text-sm font-semibold text-[#1F191A]">{exp.role}</p>
                    <p className="text-sm text-[#4A3E40]">{exp.place}</p>
                    <p className="font-mono tabular-nums text-xs text-[#6B5D60] mt-1">
                      {exp.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 2: Educación */}
          <div className="rounded-2xl p-6 bg-[#FBF2EB] border border-[#EED9C8] flex flex-col justify-between">
            <div className="space-y-5">
              <h3 className="font-serif text-2xl font-semibold text-[#1F191A]">Educación</h3>
              <ul className="space-y-4">
                {EDUCATION.map((edu, idx) => (
                  <li
                    key={`${edu.program}-${idx}`}
                    className="pb-3.5 border-b border-[#EAD2BE] last:border-b-0 last:pb-0"
                  >
                    <p className="text-sm font-semibold text-[#1F191A]">{edu.program}</p>
                    {edu.institution && (
                      <p className="text-sm text-[#4A3E40]">{edu.institution}</p>
                    )}
                    <p className="font-mono tabular-nums text-xs text-[#6B5D60] mt-1">
                      {edu.year}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 3: Habilidades */}
          <div className="rounded-2xl p-6 bg-[#FDF6E9] border border-[#EFE0BF] flex flex-col justify-between">
            <div className="space-y-5">
              <h3 className="font-serif text-2xl font-semibold text-[#1F191A]">Habilidades</h3>
              <ul className="space-y-2">
                {SKILLS.map((skill) => {
                  const selected = activeSkill === skill;
                  return (
                    <li key={skill}>
                      <button
                        type="button"
                        onClick={() => setActiveSkill(selected ? null : skill)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors focus-visible:outline-2 focus-visible:outline-[#6E1B1A] ${
                          selected
                            ? 'bg-white font-semibold text-[#6E1B1A] border border-[#E4D1B0]'
                            : 'text-[#352C2E] hover:bg-white/60'
                        }`}
                      >
                        {skill}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Card 4: Contactos & Redes */}
          <div
            id="contactos"
            className="rounded-2xl p-6 bg-[#F7F1F3] border border-[#E5D7DC] flex flex-col justify-between"
          >
            <div className="space-y-5">
              <h3 className="font-serif text-2xl font-semibold text-[#1F191A]">Contactos</h3>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-[#6B5D60]">Correo electrónico</p>
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${CONTACT_LINKS.email}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F191A] hover:text-[#6E1B1A] transition-colors break-all focus-visible:outline-2 focus-visible:outline-[#6E1B1A]"
                    >
                      <Mail className="w-4 h-4 shrink-0 text-[#6E1B1A]" />
                      <span>{CONTACT_LINKS.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copiar correo"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-white border border-[#E0D4D9] text-xs font-medium text-[#4A3E40] hover:border-[#6E1B1A] hover:text-[#6E1B1A] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#6E1B1A]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#6E1B1A]" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E5D7DC] space-y-1.5">
                  <p className="text-xs font-medium text-[#6B5D60]">WhatsApp</p>
                  <a
                    href={CONTACT_LINKS.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#E0D4D9] text-sm font-semibold text-[#1F191A] hover:border-[#6E1B1A] hover:text-[#6E1B1A] transition-colors focus-visible:outline-2 focus-visible:outline-[#6E1B1A]"
                  >
                    <span className="inline-flex items-center gap-2 font-mono tabular-nums">
                      <MessageCircle className="w-4 h-4 text-[#6E1B1A]" />
                      {CONTACT_LINKS.whatsappDisplay}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                  </a>
                </div>

                <div className="pt-3 border-t border-[#E5D7DC] space-y-2">
                  <p className="text-xs font-medium text-[#6B5D60]">Instagram</p>
                  <div className="flex flex-col gap-2">
                    {CONTACT_LINKS.instagrams.map((ig) => (
                      <a
                        key={ig.handle}
                        href={ig.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-white border border-[#E0D4D9] text-sm font-semibold text-[#1F191A] hover:border-[#C86DD7] hover:text-[#5B1D66] transition-colors focus-visible:outline-2 focus-visible:outline-[#6E1B1A]"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Instagram className="w-4 h-4 text-[#C86DD7]" />
                          {ig.handle}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Direct Message Redirect Composer */}
        <div className="rounded-2xl bg-white border border-[#E7DFE4] p-6 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs font-medium text-[#6B5D60]">Contacto directo</p>
              <h3 className="font-serif text-2xl font-semibold text-[#1F191A]">
                Escríbeme directamente
              </h3>
              <p className="text-sm text-[#5C4E51]">
                Prepara tu mensaje y redirígete directamente a WhatsApp o correo electrónico.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="visitor-name"
                  className="block text-xs font-medium text-[#4A3E40] mb-1.5"
                >
                  Tu nombre
                </label>
                <input
                  id="visitor-name"
                  type="text"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder="Ej. María Pérez"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CCD2] bg-[#FAF8F6] text-sm text-[#1F191A] placeholder:text-[#8E7F82] focus:outline-none focus:border-[#6E1B1A]"
                />
              </div>

              <div>
                <label
                  htmlFor="service-select"
                  className="block text-xs font-medium text-[#4A3E40] mb-1.5"
                >
                  Servicio de interés
                </label>
                <select
                  id="service-select"
                  value={selectedService}
                  onChange={(e) => onServiceChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CCD2] bg-[#FAF8F6] text-sm text-[#1F191A] focus:outline-none focus:border-[#6E1B1A]"
                >
                  <option value="">Consulta general</option>
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="message-body"
                  className="block text-xs font-medium text-[#4A3E40] mb-1.5"
                >
                  Mensaje
                </label>
                <textarea
                  id="message-body"
                  rows={2}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Cuéntame brevemente sobre tu marca, campaña o proyecto..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8CCD2] bg-[#FAF8F6] text-sm text-[#1F191A] placeholder:text-[#8E7F82] focus:outline-none focus:border-[#6E1B1A]"
                />
              </div>

              <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#6E1B1A] text-white text-xs md:text-sm font-semibold hover:bg-[#571413] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1B1A]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enviar por WhatsApp</span>
                </a>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F5ECF7] text-[#5B1D66] text-xs md:text-sm font-semibold hover:bg-[#EBD8F0] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E1B1A]"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar por correo</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
