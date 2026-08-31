import { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SignatureHighlights } from './components/SignatureHighlights';
import { CategoryChips } from './components/CategoryChips';
import { MenuSection } from './components/MenuSection';
import { SpecialBrunchSection } from './components/SpecialBrunchSection';
import { DessertHighlightSection } from './components/DessertHighlightSection';
import { MiddleBanner } from './components/MiddleBanner';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingCallButton } from './components/FloatingCallButton';
import { MENU_CATEGORIES } from './data/menuData';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handleSelectCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    if (categoryId !== 'all') {
      const element = document.getElementById(categoryId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      const menuEl = document.getElementById('menu');
      if (menuEl) {
        menuEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Filter menu items if search query is entered
  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) {
      if (activeCategory === 'all') return MENU_CATEGORIES;
      return MENU_CATEGORIES.filter((cat) => cat.id === activeCategory);
    }

    const q = searchQuery.toLowerCase();
    return MENU_CATEGORIES.map((cat) => {
      const matchingItems = cat.items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          (item.description && item.description.toLowerCase().includes(q)) ||
          (item.itemsIncluded && item.itemsIncluded.some((sub) => sub.toLowerCase().includes(q)))
      );
      return {
        ...cat,
        items: matchingItems,
      };
    }).filter((cat) => cat.items.length > 0);
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#090a0d] text-[#f4eedb] font-sans-main flex flex-col selection:bg-[#d4af37]/30 selection:text-[#f8df8c]">
      {/* 1. Header with luxury navigation */}
      <Header onCallClick={() => {}} />

      <main className="flex-1">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. About Section */}
        <AboutSection />

        {/* 4. Signature Highlights (Featured experiences) */}
        <SignatureHighlights />

        {/* 5. Menu Anchor & Sticky Category Filter Slider */}
        <div id="menu" className="scroll-mt-16">
          <CategoryChips
            activeCategory={activeCategory}
            onSelectCategory={handleSelectCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        </div>

        {/* 6. Complete Menu Sections */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
          {filteredCategories.length === 0 ? (
            <div className="py-20 text-center bg-[#13141c] rounded-3xl border border-[#d4af37]/20 p-8">
              <p className="font-cinzel text-xl text-[#f5ebd2] mb-2">
                Aucun plat ou boisson ne correspond à votre recherche « {searchQuery} »
              </p>
              <p className="text-xs text-[#a39f94] mb-6">
                Essayez avec un autre mot-clé (ex: café, crêpe, orange, brunch...)
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="px-6 py-2.5 rounded-full bg-[#d4af37] text-[#090a0d] font-bold text-xs uppercase tracking-wider shadow-md hover:bg-[#e5c158] transition-colors"
              >
                Réinitialiser la recherche
              </button>
            </div>
          ) : (
            filteredCategories.map((category) => (
              <MenuSection key={category.id} category={category} />
            ))
          )}
        </div>

        {/* 7. Special Dedicated Brunch Section */}
        <SpecialBrunchSection />

        {/* 8. Centerpiece Slogan Banner from Menu */}
        <MiddleBanner />

        {/* 9. Dessert Highlight Showcase */}
        <DessertHighlightSection />

        {/* 10. Contact & Location Information */}
        <ContactSection />
      </main>

      {/* 11. Footer */}
      <Footer />

      {/* 12. Floating Action Button for Mobile Users */}
      <FloatingCallButton />
    </div>
  );
}
