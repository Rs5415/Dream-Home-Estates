import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, Star, X} from 'lucide-react';
import {
  BUSINESS_INFO,
  FEEDBACK_THEMES,
  GALLERY_ITEMS,
  GalleryItem,
} from '../data/realEstateData';
import {ArchitecturalImage} from './ArchitecturalImage';

export function GalleryAndTestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeItem: GalleryItem | null =
    activeIndex !== null ? GALLERY_ITEMS[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex]);

  return (
    <>
      {/* Property Gallery */}
      <section id="gallery" className="py-16 sm:py-24 bg-[#FAF9F6] border-b border-[#E4E2DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#1B4D3E] mb-2">Property Gallery</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#181A1F]">
                Architectural &amp; Residential Showcase
              </h2>
              <p className="mt-3 text-base text-[#525866] leading-relaxed">
                Explore representative exteriors, living interiors, commercial facades, and plotted
                avenues across our residential and investment categories.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group text-left bg-white border border-[#E4E2DC] rounded-lg overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
              >
                <div className="aspect-[4/3] w-full bg-[#EAE7DF] overflow-hidden">
                  <ArchitecturalImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4">
                  <div className="text-xs text-[#525866] flex items-center gap-2">
                    <span className="font-medium text-[#1B4D3E]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.location}</span>
                  </div>
                  <p className="mt-1 text-base font-medium text-[#181A1F]">{item.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials & Verified Client Standing */}
      <section id="testimonials" className="py-16 sm:py-24 bg-white border-b border-[#E4E2DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#1B4D3E] mb-2">
                Client Trust &amp; Reviews
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#181A1F]">
                Verified Client Standing in Deoghar
              </h2>
              <p className="mt-4 text-base text-[#525866] leading-relaxed">
                We publish only verified public rating summaries rather than fabricated quotes.
                Dream Homes Estates maintains a 5.0 out of 5.0 rating across 14 local Google
                reviews in Deoghar, Jharkhand.
              </p>

              <div className="mt-6 p-6 bg-[#FAF9F6] border border-[#E4E2DC] rounded-lg">
                <div className="flex items-center gap-1 text-[#9A7B4F]" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 fill-[#9A7B4F] text-[#9A7B4F]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-display text-3xl font-semibold text-[#181A1F] tabular-nums">
                    {BUSINESS_INFO.googleRating} / 5.0
                  </span>
                  <span className="text-sm text-[#525866] tabular-nums">
                    ({BUSINESS_INFO.googleReviewCount} verified local reviews)
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#525866]">
                  Deoghar College Road, Tiwari Chowk · Google Business Profile
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {FEEDBACK_THEMES.map((theme, index) => (
                <div
                  key={theme.heading}
                  className="p-6 bg-[#FAF9F6] border border-[#E4E2DC] rounded-lg"
                >
                  <div className="flex items-center gap-2 text-xs text-[#1B4D3E] font-medium tabular-nums">
                    <span>0{index + 1}.</span>
                    <span>Observed Client Feedback Theme</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#181A1F] mt-1.5">
                    {theme.heading}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#525866] leading-relaxed">
                    {theme.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Lightbox */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-lg overflow-hidden border border-[#E4E2DC]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 w-10 h-10 inline-flex items-center justify-center rounded-md bg-white/95 text-[#181A1F] border border-[#E4E2DC] hover:bg-[#F3F2EE] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#181A1F]">
              <ArchitecturalImage
                src={activeItem.image}
                alt={activeItem.alt}
                fallbackTitle={activeItem.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-4 sm:p-5 flex items-center justify-between gap-4 bg-white">
              <div>
                <p className="text-xs text-[#1B4D3E] font-medium">
                  {activeItem.category} · {activeItem.location}
                </p>
                <p className="text-base font-semibold text-[#181A1F] mt-0.5">
                  {activeItem.title}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === null
                        ? null
                        : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    )
                  }
                  className="w-10 h-10 inline-flex items-center justify-center border border-[#D6D3CB] rounded-md hover:bg-[#F3F2EE] text-[#181A1F] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
                    )
                  }
                  className="w-10 h-10 inline-flex items-center justify-center border border-[#D6D3CB] rounded-md hover:bg-[#F3F2EE] text-[#181A1F] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
