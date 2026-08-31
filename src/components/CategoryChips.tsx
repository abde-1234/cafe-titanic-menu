import { Coffee, Citrus, Utensils, Cake, Sun, PlusCircle, Search } from 'lucide-react';
import { MENU_CATEGORIES } from '../data/menuData';

interface CategoryChipsProps {
  activeCategory: string;
  onSelectCategory: (categoryId: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const getCategoryIcon = (iconName: string) => {
  switch (iconName) {
    case 'Coffee':
      return Coffee;
    case 'Citrus':
      return Citrus;
    case 'Utensils':
      return Utensils;
    case 'Cake':
      return Cake;
    case 'Sun':
      return Sun;
    case 'PlusCircle':
      return PlusCircle;
    default:
      return Coffee;
  }
};

export function CategoryChips({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}: CategoryChipsProps) {
  return (
    <div className="sticky top-[60px] sm:top-[68px] z-30 bg-[#090a0d]/95 backdrop-blur-md border-b border-[#d4af37]/20 py-3 shadow-lg transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
        {/* Search bar & Category quick counter */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-xs sm:max-w-sm">
            <Search className="w-4 h-4 text-[#d4af37] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Rechercher un plat, boisson, café..."
              className="w-full pl-9 pr-4 py-2 rounded-full bg-[#14151c] border border-[#d4af37]/30 text-xs sm:text-sm text-[#f5ebd2] placeholder-[#807c74] focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-[#a5a198]">
            <span className="w-2 h-2 rounded-full bg-[#d4af37]" />
            <span>Prix nets en Dirhams (DH)</span>
          </div>
        </div>

        {/* Horizontal scrollable chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 pt-0.5">
          <button
            onClick={() => onSelectCategory('all')}
            className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center gap-1.5 ${
              activeCategory === 'all'
                ? 'bg-gradient-to-r from-[#e5c158] to-[#b38b29] text-[#090a0d] shadow-[0_2px_12px_rgba(212,175,55,0.35)] scale-105'
                : 'bg-[#14151c] hover:bg-[#1f212a] border border-[#d4af37]/25 text-[#d0ccc4]'
            }`}
          >
            <span>Tout le Menu</span>
          </button>

          {MENU_CATEGORIES.map((cat) => {
            const Icon = getCategoryIcon(cat.iconName);
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#e5c158] to-[#b38b29] text-[#090a0d] shadow-[0_2px_12px_rgba(212,175,55,0.35)] scale-105'
                    : 'bg-[#14151c] hover:bg-[#1f212a] border border-[#d4af37]/25 text-[#d0ccc4]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#090a0d]' : 'text-[#d4af37]'}`} />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
