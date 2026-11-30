import {useEffect} from 'react';
import {MapPin, MessageCircle, Phone, X} from 'lucide-react';
import {BUSINESS_INFO, PropertyItem, buildWhatsAppUrl} from '../data/realEstateData';
import {ArchitecturalImage} from './ArchitecturalImage';

interface PropertyDetailModalProps {
  property: PropertyItem | null;
  onClose: () => void;
  onEnquire: (propertyTitle: string) => void;
}

export function PropertyDetailModal({
  property,
  onClose,
  onEnquire,
}: PropertyDetailModalProps) {
  useEffect(() => {
    if (!property) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [property, onClose]);

  if (!property) return null;

  const whatsappHref = buildWhatsAppUrl(
    `Hello Dream Home Estates, I would like details and availability for ${property.title} (${property.location}).`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white border border-[#E4E2DC] rounded-lg overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close property details"
          className="absolute top-3 right-3 z-10 w-10 h-10 inline-flex items-center justify-center rounded-md bg-white/95 text-[#181A1F] border border-[#E4E2DC] hover:bg-[#F3F2EE] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[16/10] w-full bg-[#EAE7DF]">
          <ArchitecturalImage
            src={property.image}
            alt={property.imageAlt}
            fallbackTitle={property.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#525866]">
            <span className="font-medium text-[#1B4D3E]">{property.listingStatus}</span>
            <span aria-hidden="true">·</span>
            <span>{property.propertyType}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{property.configuration}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{property.area}</span>
          </div>

          <h3
            id="property-modal-title"
            className="font-display text-2xl sm:text-3xl font-semibold text-[#181A1F] mt-2"
          >
            {property.title}
          </h3>

          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#525866]">
            <MapPin className="w-4 h-4 text-[#1B4D3E] shrink-0" aria-hidden="true" />
            <span>{property.location}</span>
          </p>

          <p className="mt-4 text-sm font-medium text-[#181A1F]">
            {property.priceLabel}
          </p>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#525866]">
            {property.description}
          </p>

          <div className="mt-6 pt-5 border-t border-[#E4E2DC]">
            <h4 className="text-sm font-semibold text-[#181A1F] mb-3">Key Highlights</h4>
            <ul className="space-y-2 text-sm text-[#525866]">
              {property.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="text-[#1B4D3E] font-semibold" aria-hidden="true">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 pt-5 border-t border-[#E4E2DC] flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onEnquire(property.title);
                onClose();
              }}
              className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] text-sm font-medium text-white bg-[#1B4D3E] hover:bg-[#143B2F] rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              Enquire About This Property
            </button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-medium text-[#181A1F] bg-[#FAF9F6] hover:bg-[#EFECE4] border border-[#D6D3CB] rounded-md transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#1B4D3E]" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-sm font-medium text-[#525866] hover:text-[#181A1F] whitespace-nowrap"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
