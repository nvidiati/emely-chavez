import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Expand, Grid2X2, LayoutList, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GalleryPhoto, PORTFOLIO_CHAPTERS, PortfolioChapter } from '../data/portfolioData';

interface ShowcaseSectionProps {
  activeChapterId: string;
  onSelectChapter: (id: string) => void;
}

export function ShowcaseSection({ activeChapterId, onSelectChapter }: ShowcaseSectionProps) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'interactive' | 'gallery'>('interactive');
  const [galleryFilter, setGalleryFilter] = useState<string>('all');
  const [lightbox, setLightbox] = useState<{
    photos: GalleryPhoto[];
    index: number;
    chapterTitle: string;
  } | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const chapterIndex = Math.max(
    0,
    PORTFOLIO_CHAPTERS.findIndex((c) => c.id === activeChapterId)
  );
  const currentChapter: PortfolioChapter = PORTFOLIO_CHAPTERS[chapterIndex];
  const currentPhoto = currentChapter.photos[photoIdx] ?? currentChapter.photos[0];

  useEffect(() => {
    setPhotoIdx(0);
  }, [activeChapterId]);

  useEffect(() => {
    if (!lightbox) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index - 1 + prev.photos.length) % prev.photos.length } : null
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightbox]);

  const handlePrevChapter = () => {
    const prevIdx = (chapterIndex - 1 + PORTFOLIO_CHAPTERS.length) % PORTFOLIO_CHAPTERS.length;
    onSelectChapter(PORTFOLIO_CHAPTERS[prevIdx].id);
  };

  const handleNextChapter = () => {
    const nextIdx = (chapterIndex + 1) % PORTFOLIO_CHAPTERS.length;
    onSelectChapter(PORTFOLIO_CHAPTERS[nextIdx].id);
  };

  const handlePrevPhoto = () => {
    setPhotoIdx((prev) => (prev - 1 + currentChapter.photos.length) % currentChapter.photos.length);
  };

  const handleNextPhoto = () => {
    setPhotoIdx((prev) => (prev + 1) % currentChapter.photos.length);
  };

  const filteredGalleryItems =
    galleryFilter === 'all'
      ? PORTFOLIO_CHAPTERS.flatMap((ch) =>
          ch.photos.map((photo, idx) => ({ chapter: ch, photo, idx }))
        )
      : PORTFOLIO_CHAPTERS.filter((ch) => ch.id === galleryFilter).flatMap((ch) =>
          ch.photos.map((photo, idx) => ({ chapter: ch, photo, idx }))
        );

  return (
    <section id="proyectos" className="py-16 md:py-24 border-b border-[#E7DFE4]">
      <div id="sobre-mi" className="max-w-[1200px] mx-auto px-5 md:px-8">
        {/* Section Header + Toolbar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#6B5D60]">
              Presentación interactiva · Historia y proyectos
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-[#1F191A]">
              Explora mi trabajo
            </h2>
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#EFE9EB] rounded-lg self-start">
            <button
              type="button"
              onClick={() => setViewMode('interactive')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6E1B1A] ${
                viewMode === 'interactive'
                  ? 'bg-white text-[#1F191A] shadow-sm'
                  : 'text-[#5C4E51] hover:text-[#1F191A]'
              }`}
            >
              <LayoutList className="w-3.5 h-3.5" />
              <span>Recorrido</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('gallery')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6E1B1A] ${
                viewMode === 'gallery'
                  ? 'bg-white text-[#1F191A] shadow-sm'
                  : 'text-[#5C4E51] hover:text-[#1F191A]'
              }`}
            >
              <Grid2X2 className="w-3.5 h-3.5" />
              <span>Galería (12)</span>
            </button>
          </div>
        </div>

        {viewMode === 'interactive' ? (
          <div>
            {/* Chapter Selector Tabs */}
            <div
              role="tablist"
              aria-label="Capítulos del portafolio"
              className="flex flex-wrap items-center gap-2 mb-8"
            >
              {PORTFOLIO_CHAPTERS.map((chapter) => {
                const isActive = chapter.id === currentChapter.id;
                return (
                  <button
                    key={chapter.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => onSelectChapter(chapter.id)}
                    className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-lg border transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6E1B1A] ${
                      isActive
                        ? 'bg-[#F5ECF7] border-[#C86DD7] text-[#5B1D66]'
                        : 'bg-white border-[#E7DFE4] text-[#4A3E40] hover:border-[#C86DD7]/60 hover:text-[#1F191A]'
                    }`}
                  >
                    <span className="font-mono tabular-nums mr-1.5 opacity-70">
                      {chapter.indexLabel}.
                    </span>
                    {chapter.title}
                  </button>
                );
              })}
            </div>

            {/* Split Interactive Card */}
            <div className="bg-white border border-[#E7DFE4] rounded-2xl p-6 md:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                {/* Left Narrative Column */}
                <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentChapter.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-4"
                    >
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6B5D60]">
                        {currentChapter.metadata.map((meta, idx) => (
                          <span key={meta} className="flex items-center gap-2">
                            {idx > 0 && <span aria-hidden="true">·</span>}
                            <span>{meta}</span>
                          </span>
                        ))}
                      </div>

                      <h3 className="font-serif text-2xl md:text-3xl font-semibold tracking-tight text-[#1F191A]">
                        {currentChapter.indexLabel}. {currentChapter.title}
                      </h3>

                      <div className="space-y-3 text-sm md:text-[15px] leading-relaxed text-[#4A3E40]">
                        {currentChapter.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>

                      {currentChapter.funFact && (
                        <div className="mt-4 p-4 rounded-xl bg-[#FDF6E9] border border-[#EFE2C6] text-sm text-[#3F3116]">
                          {currentChapter.funFact}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* Anterior / Siguiente Chapter Buttons (Canva Interactive Flow) */}
                  <div className="pt-6 border-t border-[#E7DFE4] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handlePrevChapter}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#F5ECF7] text-[#5B1D66] text-xs font-semibold hover:bg-[#EBD8F0] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6E1B1A]"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Anterior</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleNextChapter}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C86DD7] text-white text-xs font-semibold hover:bg-[#B254C2] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6E1B1A]"
                      >
                        <span>Siguiente</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="font-mono tabular-nums text-xs text-[#6B5D60]">
                      {chapterIndex + 1} / {PORTFOLIO_CHAPTERS.length}
                    </span>
                  </div>
                </div>

                {/* Right Photo Carousel Column */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
                  <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F3ECEF] border border-[#E7DFE4] group">
                    {!brokenImages[currentPhoto.src] ? (
                      <img
                        src={currentPhoto.src}
                        alt={currentPhoto.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [currentPhoto.src]: true }))
                        }
                        onClick={() =>
                          setLightbox({
                            photos: currentChapter.photos,
                            index: photoIdx,
                            chapterTitle: currentChapter.title,
                          })
                        }
                        className={`w-full h-full object-cover ${
                          currentPhoto.objectPositionClass ?? 'object-center'
                        } cursor-zoom-in transition-transform duration-300 group-hover:scale-[1.015]`}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm text-[#5C4E51]">
                        {currentPhoto.caption}
                      </div>
                    )}

                    {/* Expand to Lightbox button */}
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          photos: currentChapter.photos,
                          index: photoIdx,
                          chapterTitle: currentChapter.title,
                        })
                      }
                      aria-label="Ampliar fotografía"
                      className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/90 text-[#1F191A] shadow-sm hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-[#6E1B1A]"
                    >
                      <Expand className="w-4 h-4" />
                    </button>

                    {/* Caption scrim */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-4 py-3">
                      <p className="text-xs md:text-sm font-medium text-white">
                        {currentPhoto.caption}
                      </p>
                    </div>
                  </div>

                  {/* Mini Photo Carousel Controls + Thumbnails */}
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      {currentChapter.photos.map((photo, idx) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() => setPhotoIdx(idx)}
                          aria-label={`Ver fotografía ${idx + 1} de ${currentChapter.title}`}
                          className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all focus-visible:outline-2 focus-visible:outline-[#6E1B1A] ${
                            idx === photoIdx
                              ? 'border-[#C86DD7] ring-1 ring-[#C86DD7]/40'
                              : 'border-transparent opacity-65 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrevPhoto}
                        aria-label="Fotografía anterior"
                        className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#F5ECF7] text-[#5B1D66] hover:bg-[#EBD8F0] transition-colors focus-visible:outline-2 focus-visible:outline-[#6E1B1A]"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="font-mono tabular-nums text-xs font-medium text-[#4A3E40] px-1">
                        {photoIdx + 1} / {currentChapter.photos.length}
                      </span>
                      <button
                        type="button"
                        onClick={handleNextPhoto}
                        aria-label="Siguiente fotografía"
                        className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#C86DD7] text-white hover:bg-[#B254C2] transition-colors focus-visible:outline-2 focus-visible:outline-[#6E1B1A]"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Full Gallery Grid with Category Filter */
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setGalleryFilter('all')}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6E1B1A] ${
                  galleryFilter === 'all'
                    ? 'bg-[#6E1B1A] border-[#6E1B1A] text-white'
                    : 'bg-white border-[#E7DFE4] text-[#4A3E40] hover:border-[#6E1B1A]'
                }`}
              >
                Todas (12)
              </button>
              {PORTFOLIO_CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setGalleryFilter(ch.id)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#6E1B1A] ${
                    galleryFilter === ch.id
                      ? 'bg-[#6E1B1A] border-[#6E1B1A] text-white'
                      : 'bg-white border-[#E7DFE4] text-[#4A3E40] hover:border-[#6E1B1A]'
                  }`}
                >
                  {ch.title}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGalleryItems.map(({ chapter, photo, idx }) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() =>
                    setLightbox({
                      photos: chapter.photos,
                      index: idx,
                      chapterTitle: chapter.title,
                    })
                  }
                  className="group text-left bg-white border border-[#E7DFE4] rounded-2xl overflow-hidden hover:border-[#C86DD7] transition-colors focus-visible:outline-2 focus-visible:outline-[#6E1B1A]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F3ECEF]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${
                        photo.objectPositionClass ?? 'object-center'
                      } transition-transform duration-300 group-hover:scale-[1.03]`}
                    />
                  </div>
                  <div className="p-4 space-y-1">
                    <p className="text-xs text-[#6B5D60]">{chapter.title}</p>
                    <p className="text-sm font-semibold text-[#1F191A] line-clamp-1">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.chapterTitle}
          className="fixed inset-0 z-50 bg-black/90 flex flex-col justify-between p-4 md:p-8"
          onClick={() => setLightbox(null)}
        >
          <div
            className="flex items-center justify-between text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-sm">
              <span className="font-serif font-semibold">{lightbox.chapterTitle}</span>
              <span className="mx-2 text-white/50">·</span>
              <span className="font-mono tabular-nums text-white/80">
                {lightbox.index + 1} / {lightbox.photos.length}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Cerrar vista ampliada"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightbox((prev) =>
                  prev
                    ? {
                        ...prev,
                        index: (prev.index - 1 + prev.photos.length) % prev.photos.length,
                      }
                    : null
                )
              }
              aria-label="Imagen anterior"
              className="absolute left-0 md:left-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white/15 text-white hover:bg-white/25 transition-colors focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img
              src={lightbox.photos[lightbox.index].src}
              alt={lightbox.photos[lightbox.index].alt}
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain rounded-xl"
            />

            <button
              type="button"
              onClick={() =>
                setLightbox((prev) =>
                  prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
                )
              }
              aria-label="Siguiente imagen"
              className="absolute right-0 md:right-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white/15 text-white hover:bg-white/25 transition-colors focus-visible:outline-2 focus-visible:outline-white"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <p className="text-center text-sm text-white/90">
            {lightbox.photos[lightbox.index].caption}
          </p>
        </div>
      )}
    </section>
  );
}
