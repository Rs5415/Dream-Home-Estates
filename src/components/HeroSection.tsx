import {FormEvent, useEffect, useState} from 'react';
import {ArrowRight, Search} from 'lucide-react';
import {HERO_IMAGE, PropertyCategory} from '../data/realEstateData';
import {ArchitecturalImage} from './ArchitecturalImage';

interface HeroSectionProps {
  searchQuery: string;
  selectedCategory: PropertyCategory;
  onSearchApply: (query: string, category: PropertyCategory) => void;
}

export function HeroSection({
  searchQuery,
  selectedCategory,
  onSearchApply,
}: HeroSectionProps) {
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [localCategory, setLocalCategory] = useState<PropertyCategory>(selectedCategory);

  useEffect(() => {
    setLocalQuery(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    setLocalCategory(selectedCategory);
  }, [selectedCategory]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchApply(localQuery, localCategory);
    const el = document.getElementById('properties');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <section id="home" className="bg-[#FAF9F6] pt-8 pb-14 sm:pt-12 sm:pb-20 border-b border-[#E4E2DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center py-2">
            <p className="text-sm font-medium text-[#1B4D3E] tracking-tight mb-3">
              Deoghar &amp; Jasidih, Jharkhand
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.12] tracking-tight text-[#181A1F]">
              Trusted guidance to buy, sell, and invest in Deoghar real estate.
            </h1>
            <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#525866] max-w-xl">
              Dream Home Estates connects families and property investors with residential flats,
              independent homes, commercial spaces, and land parcels near Baba Baidyanath Dham,
              Deoghar International Airport, and AIIMS Deoghar.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#properties"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-medium text-white bg-[#1B4D3E] hover:bg-[#143B2F] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B4D3E]"
              >
                <span>Explore Properties</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] text-sm font-medium text-[#181A1F] bg-white hover:bg-[#F3F2EE] border border-[#D6D3CB] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B4D3E]"
              >
                Contact Us
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[440px] rounded-lg overflow-hidden border border-[#E4E2DC] bg-[#EAE7DF]">
              <ArchitecturalImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackTitle="Dream Home Estates Featured Architecture"
                className="w-full h-full object-cover"
                priority
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 via-black/30 to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-white">
                <p className="text-sm font-medium">
                  Residential Apartments · Villas · Plots · Commercial Spaces
                </p>
                <span className="text-xs text-white/90">
                  Tiwari Chowk, Deoghar College Road
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Property Search & Quick Filter Bar below hero split */}
        <form
          onSubmit={handleSubmit}
          aria-label="Property search and filter"
          className="mt-10 bg-white border border-[#E4E2DC] rounded-lg p-4 sm:p-5"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-5">
              <label
                htmlFor="hero-search-input"
                className="block text-xs font-medium text-[#525866] mb-1.5"
              >
                Search by project name or locality
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#525866] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="hero-search-input"
                  type="text"
                  value={localQuery}
                  onChange={(e) => setLocalQuery(e.target.value)}
                  placeholder="e.g. KRD Enclave, Jasidih, Chhattisi, 3 BHK"
                  className="w-full pl-10 pr-4 py-2.5 min-h-[44px] text-sm text-[#181A1F] bg-[#FAF9F6] border border-[#D6D3CB] rounded-md placeholder:text-[#7A808E] focus:outline-none focus:border-[#1B4D3E] focus:ring-1 focus:ring-[#1B4D3E]"
                />
              </div>
            </div>

            <div className="md:col-span-4">
              <label
                htmlFor="hero-category-select"
                className="block text-xs font-medium text-[#525866] mb-1.5"
              >
                Property category
              </label>
              <select
                id="hero-category-select"
                value={localCategory}
                onChange={(e) => setLocalCategory(e.target.value as PropertyCategory)}
                className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-[#181A1F] bg-[#FAF9F6] border border-[#D6D3CB] rounded-md focus:outline-none focus:border-[#1B4D3E] focus:ring-1 focus:ring-[#1B4D3E]"
              >
                <option value="all">All Categories</option>
                <option value="residential">Residential Properties (Flats &amp; Villas)</option>
                <option value="commercial">Commercial Properties</option>
                <option value="plots">Residential Plots &amp; Land</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-medium text-white bg-[#181A1F] hover:bg-[#2C303A] rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#181A1F]"
              >
                Find Properties
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
