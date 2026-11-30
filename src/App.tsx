import {useState} from 'react';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {PropertiesSection} from './components/PropertiesSection';
import {AboutAndServicesSection} from './components/AboutAndServicesSection';
import {GalleryAndTestimonialsSection} from './components/GalleryAndTestimonialsSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {PropertyDetailModal} from './components/PropertyDetailModal';
import {PropertyCategory, PropertyItem} from './data/realEstateData';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<PropertyCategory>('all');
  const [activeProperty, setActiveProperty] = useState<PropertyItem | null>(null);
  const [preselectedInterest, setPreselectedInterest] = useState('');

  const handleSearchApply = (query: string, category: PropertyCategory) => {
    setSearchQuery(query);
    setSelectedCategory(category);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
  };

  const handleEnquireFromProperty = (propertyTitle: string) => {
    setPreselectedInterest(propertyTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#181A1F]">
      <Header />

      <main className="flex-1">
        <HeroSection
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          onSearchApply={handleSearchApply}
        />

        <PropertiesSection
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onClearFilters={handleClearFilters}
          onSelectProperty={setActiveProperty}
        />

        <AboutAndServicesSection />

        <GalleryAndTestimonialsSection />

        <ContactSection preselectedInterest={preselectedInterest} />
      </main>

      <Footer />

      <PropertyDetailModal
        property={activeProperty}
        onClose={() => setActiveProperty(null)}
        onEnquire={handleEnquireFromProperty}
      />
    </div>
  );
}
