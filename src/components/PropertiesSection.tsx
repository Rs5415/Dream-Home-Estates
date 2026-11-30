import {ArrowUpRight, MapPin} from 'lucide-react';
import {PROPERTIES, PropertyCategory, PropertyItem} from '../data/realEstateData';
import {ArchitecturalImage} from './ArchitecturalImage';

interface PropertiesSectionProps {
  searchQuery: string;
  selectedCategory: PropertyCategory;
  onCategoryChange: (category: PropertyCategory) => void;
  onClearFilters: () => void;
  onSelectProperty: (property: PropertyItem) => void;
}

const FILTER_TABS: {id: PropertyCategory; label: string}[] = [
  {id: 'all', label: 'All Properties'},
  {id: 'residential', label: 'Residential Properties'},
  {id: 'commercial', label: 'Commercial Properties'},
  {id: 'plots', label: 'Plots & Land'},
];

export function PropertiesSection({
  searchQuery,
  selectedCategory,
  onCategoryChange,
  onClearFilters,
  onSelectProperty,
}: PropertiesSectionProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = PROPERTIES.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      item.title,
      item.location,
      item.propertyType,
      item.configuration,
      item.description,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const residentialSpotlight = PROPERTIES.filter((p) => p.category === 'residential');
  const commercialAndPlotsSpotlight = PROPERTIES.filter(
    (p) => p.category === 'commercial' || p.category === 'plots'
  );

  return (
    <section id="properties" className="py-16 sm:py-24 bg-white border-b border-[#E4E2DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-[#E4E2DC]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1B4D3E] mb-2">
              Property Portfolio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#181A1F]">
              Featured Residential &amp; Commercial Opportunities
            </h2>
            <p className="mt-3 text-base text-[#525866] leading-relaxed">
              Verified residential projects in Deoghar and Jasidih alongside illustrative category
              showcases for villas, commercial spaces, and plotted land. Live pricing and unit
              availability are shared directly upon enquiry.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter properties by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F3F2EE] border border-[#E4E2DC] rounded-lg self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(tab.id)}
                  className={`px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] ${
                    active
                      ? 'bg-white text-[#181A1F] shadow-sm'
                      : 'text-[#525866] hover:text-[#181A1F]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category anchors and brief residential/commercial summary bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-[#525866]">
          <div className="flex flex-wrap items-center gap-4">
            <a
              id="residential"
              href="#properties"
              onClick={(e) => {
                e.preventDefault();
                onCategoryChange('residential');
              }}
              className="hover:text-[#181A1F] underline-offset-4 hover:underline"
            >
              Residential ({residentialSpotlight.length})
            </a>
            <span aria-hidden="true">·</span>
            <a
              id="commercial"
              href="#properties"
              onClick={(e) => {
                e.preventDefault();
                onCategoryChange('commercial');
              }}
              className="hover:text-[#181A1F] underline-offset-4 hover:underline"
            >
              Commercial &amp; Plots ({commercialAndPlotsSpotlight.length})
            </a>
          </div>

          {(normalizedQuery || selectedCategory !== 'all') && (
            <button
              type="button"
              onClick={onClearFilters}
              className="text-xs font-medium text-[#1B4D3E] hover:underline cursor-pointer py-1"
            >
              Reset filters ({filtered.length} shown)
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 p-10 bg-[#FAF9F6] border border-[#E4E2DC] rounded-lg text-center">
            <p className="text-base font-medium text-[#181A1F]">
              No matching properties found for &ldquo;{searchQuery}&rdquo;.
            </p>
            <p className="mt-2 text-sm text-[#525866]">
              Clear your search filter or contact our Deoghar office directly for custom property
              requirements.
            </p>
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-5 inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] text-sm font-medium text-white bg-[#1B4D3E] hover:bg-[#143B2F] rounded-md transition-colors cursor-pointer"
            >
              Show All Properties
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((property) => (
              <article
                key={property.id}
                className="flex flex-col bg-[#FAF9F6] border border-[#E4E2DC] rounded-lg overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] w-full bg-[#EAE7DF] overflow-hidden">
                  <ArchitecturalImage
                    src={property.image}
                    alt={property.imageAlt}
                    fallbackTitle={property.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-col flex-1 p-6">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#525866]">
                    <span className="font-medium text-[#1B4D3E]">{property.listingStatus}</span>
                    <span aria-hidden="true">·</span>
                    <span>{property.propertyType}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{property.configuration}</span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[#181A1F] mt-2">
                    {property.title}
                  </h3>

                  <p className="mt-1.5 flex items-start gap-1.5 text-sm text-[#525866]">
                    <MapPin className="w-4 h-4 text-[#1B4D3E] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{property.location}</span>
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#525866] flex-1">
                    {property.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#E4E2DC] flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs text-[#525866] tabular-nums truncate">
                        {property.area}
                      </p>
                      <p className="text-sm font-semibold text-[#181A1F] truncate">
                        {property.priceLabel}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProperty(property)}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] text-xs font-medium text-[#181A1F] bg-white hover:bg-[#1B4D3E] hover:text-white border border-[#D6D3CB] hover:border-[#1B4D3E] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
