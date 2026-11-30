import {Check} from 'lucide-react';
import {
  BUSINESS_INFO,
  SERVICES,
  WHY_CHOOSE_PILLARS,
} from '../data/realEstateData';
import {ArchitecturalImage} from './ArchitecturalImage';

export function AboutAndServicesSection() {
  return (
    <>
      {/* About Us */}
      <section id="about" className="py-16 sm:py-24 bg-[#FAF9F6] border-b border-[#E4E2DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6">
              <div className="w-full aspect-[4/3] lg:h-full rounded-lg overflow-hidden border border-[#E4E2DC] bg-[#EAE7DF]">
                <ArchitecturalImage
                  src="./src/assets/images/residential_interior_living_1796043676918.jpg"
                  alt="Modern sunlit apartment interior representing comfortable residential living in Deoghar"
                  fallbackTitle="About Dream Home Estates"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#1B4D3E] mb-2">About Us</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#181A1F]">
                Focused property consultancy rooted in Deoghar, Jharkhand.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#525866]">
                Operating from Tiwari Chowk on Deoghar College Road, Dream Home Estates assists
                homebuyers, property owners, and long-term investors navigating residential and
                commercial real estate across Deoghar and Jasidih.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#525866]">
                As infrastructure expands around Baba Baidyanath Dham, Deoghar International
                Airport, and AIIMS Deoghar, choosing the right locality and verifying property
                details requires dependable on-ground support. Our role is to simplify site
                visits, clarify locality strengths, and support smooth transactions without
                unnecessary complexity.
              </p>

              <div className="mt-8 pt-6 border-t border-[#E4E2DC] grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-medium text-[#525866]">Office Location</p>
                  <p className="mt-1 text-sm font-medium text-[#181A1F]">
                    {BUSINESS_INFO.addressLine1}
                  </p>
                  <p className="text-sm text-[#525866]">{BUSINESS_INFO.addressLine2}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#525866]">Direct Consultation</p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-1 inline-block text-sm font-semibold text-[#1B4D3E] hover:underline tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                  <p className="text-sm text-[#525866]">Buying, Selling &amp; Site Visits</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services & Why Choose Us */}
      <section id="services" className="py-16 sm:py-24 bg-white border-b border-[#E4E2DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1B4D3E] mb-2">Our Services</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#181A1F]">
              Practical support from shortlist to possession.
            </h2>
            <p className="mt-3 text-base text-[#525866] leading-relaxed">
              Every service is structured around clear property facts, accompanied site visits, and
              attentive coordination for both buyers and property sellers.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((service) => (
              <div
                key={service.number}
                className="p-6 sm:p-8 bg-[#FAF9F6] border border-[#E4E2DC] rounded-lg flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold text-[#1B4D3E] tabular-nums">
                    {service.number}.
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#181A1F] mt-1.5">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525866]">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-6 pt-5 border-t border-[#E4E2DC] space-y-2">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-[#181A1F]">
                      <Check className="w-4 h-4 text-[#1B4D3E] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Why Choose Us */}
          <div id="why-choose-us" className="mt-16 pt-14 border-t border-[#E4E2DC]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4">
                <p className="text-sm font-medium text-[#1B4D3E] mb-2">Why Choose Us</p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#181A1F]">
                  Why families and investors work with Dream Home Estates
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#525866] leading-relaxed">
                  Real estate decisions depend on accurate local context and steady follow-through.
                </p>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {WHY_CHOOSE_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="p-6 bg-white border border-[#E4E2DC] rounded-lg"
                  >
                    <h4 className="text-base font-semibold text-[#181A1F]">{pillar.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
