import {BUSINESS_INFO} from '../data/realEstateData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#181A1F] text-[#E4E2DC] py-14 border-t border-[#2A2D35]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#2A2D35]">
          <div className="md:col-span-5">
            <a
              href="#home"
              aria-label="Dream Home Estates Home"
              className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
            >
              <picture className="block shrink-0">
                <source srcSet="./assets/dream-home-estates-logo.webp" type="image/webp" />
                <img
                  src="./assets/dream-home-estates-logo.png"
                  alt="Dream Home Estates – Your Dream Property, Our Commitment"
                  width={133}
                  height={80}
                  loading="lazy"
                  decoding="async"
                  className="h-16 sm:h-20 w-auto object-contain block select-none"
                />
              </picture>
            </a>
            <p className="mt-3 text-sm text-[#A3A7B0] leading-relaxed max-w-sm">
              Real estate consultancy serving homebuyers, property owners, and investors across
              Deoghar and Jasidih, Jharkhand.
            </p>
            <div className="mt-5 text-sm text-[#C7C9CE] space-y-1">
              <p>{BUSINESS_INFO.addressLine1}</p>
              <p>{BUSINESS_INFO.addressLine2}</p>
              <p className="pt-1">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="text-white hover:underline tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-[#A3A7B0]">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#properties" className="hover:text-white transition-colors">
                  Properties
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Property Gallery
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white mb-4">Official Channels</h3>
            <ul className="space-y-2.5 text-sm text-[#A3A7B0]">
              {BUSINESS_INFO.socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8E939E]">
          <p className="tabular-nums">
            &copy; {currentYear} Dream Home Estates. All rights reserved.
          </p>
          <p>Deoghar, Jharkhand · Real Estate Advisory</p>
        </div>
      </div>
    </footer>
  );
}
