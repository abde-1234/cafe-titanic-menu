import { Coffee, Citrus, Utensils, Cake, Sun, PlusCircle, Check, Sparkles, Droplets } from 'lucide-react';
import { MenuCategory, MenuItem } from '../types';

interface MenuSectionProps {
  category: MenuCategory;
  filteredItems?: MenuItem[];
  onItemSelect?: (item: MenuItem) => void;
  key?: string;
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

export function MenuSection({ category, filteredItems }: MenuSectionProps) {
  const items = filteredItems || category.items;
  const Icon = getCategoryIcon(category.iconName);

  if (items.length === 0) return null;

  return (
    <section id={category.id} className="py-12 scroll-mt-28">
      {/* Category Header */}
      <div className="mb-8 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#d4af37]/20 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/25 text-xs font-semibold text-[#d4af37] tracking-wider uppercase mb-2">
            <Icon className="w-3.5 h-3.5" />
            <span>Catégorie</span>
          </div>
          <h2 className="font-cinzel text-2xl sm:text-3xl font-extrabold text-[#f5ebd2] tracking-wide">
            {category.title}
          </h2>
          {category.subtitle && (
            <p className="text-xs sm:text-sm text-[#a8a49a] mt-1 font-light">
              {category.subtitle}
            </p>
          )}
        </div>

        {category.note && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#181a24] border border-[#d4af37]/30 text-xs font-medium text-[#e5c158] self-center sm:self-auto">
            <Droplets className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>{category.note}</span>
          </div>
        )}
      </div>

      {/* 1. LIST LAYOUT (e.g. Boissons Chaudes) */}
      {category.layout === 'list' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4 bg-[#12131a]/80 p-6 sm:p-8 rounded-2xl border border-[#d4af37]/25 shadow-xl">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between py-2.5 border-b border-white/5 hover:border-[#d4af37]/30 group transition-colors"
            >
              <div className="flex-1 pr-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-medium text-sm sm:text-base text-[#f5ebd2] group-hover:text-gold-gradient transition-colors">
                    {item.name}
                  </span>
                </div>
                {item.description && (
                  <p className="text-[11px] sm:text-xs text-[#8c887e] font-light mt-0.5">
                    {item.description}
                  </p>
                )}
              </div>

              {/* Dotted Leader & Price */}
              <div className="shrink-0 flex items-center gap-2">
                <span className="font-cinzel text-base sm:text-lg font-bold text-[#e5c158] bg-[#1a1b24] px-3 py-1 rounded-lg border border-[#d4af37]/30 group-hover:border-[#d4af37] transition-colors">
                  {item.price} <span className="text-xs font-sans text-[#a8a49a]">DH</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 2. CARDS LAYOUT (e.g. Jus Frais, Desserts) */}
      {category.layout === 'cards' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl overflow-hidden bg-[#13141c] border transition-all duration-300 flex flex-col justify-between group shadow-lg hover:-translate-y-1 ${
                item.highlight
                  ? 'border-[#d4af37] shadow-[0_0_25px_rgba(212,175,55,0.15)] ring-1 ring-[#d4af37]/40'
                  : 'border-[#d4af37]/20 hover:border-[#d4af37]/60'
              }`}
            >
              {item.image && (
                <div className="relative h-44 sm:h-48 overflow-hidden bg-[#0a0a0f]">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#13141c] via-transparent to-transparent" />
                  
                  {item.badge && (
                    <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#090a0d]/85 backdrop-blur-md border border-[#d4af37]/40 text-[10px] font-bold text-[#f5ebd2]">
                      {item.badge}
                    </div>
                  )}

                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#b38b29] text-[#090a0d] font-cinzel text-sm font-extrabold shadow-md">
                    {item.price} DH
                  </div>
                </div>
              )}

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-cinzel text-lg font-bold text-[#f5ebd2] group-hover:text-gold-gradient transition-colors">
                    {item.name}
                  </h3>
                  {item.description && (
                    <p className="text-xs text-[#a5a198] mt-1.5 font-light leading-relaxed">
                      {item.description}
                    </p>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[11px] text-[#78746c] uppercase tracking-wider">
                    Préparé à la commande
                  </span>
                  <span className="text-xs font-bold text-[#d4af37] group-hover:underline">
                    Déguster →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. COMBOS LAYOUT (e.g. Brunchs, Petits Déjeuners) */}
      {category.layout === 'combos' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl overflow-hidden bg-[#13141d] border transition-all duration-300 flex flex-col group shadow-xl ${
                item.highlight
                  ? 'border-[#d4af37] ring-1 ring-[#d4af37]/40 shadow-[0_0_30px_rgba(212,175,55,0.18)]'
                  : 'border-[#d4af37]/20 hover:border-[#d4af37]/50'
              }`}
            >
              {/* Header with image */}
              <div className="relative h-48 sm:h-56 overflow-hidden">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#13141d] via-[#13141d]/40 to-black/30" />

                {item.badge && (
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0c0d10]/90 backdrop-blur-md border border-[#d4af37]/50 text-xs font-bold text-[#f5ebd2] flex items-center gap-1.5 shadow-md">
                    <Sparkles className="w-3 h-3 text-[#d4af37]" />
                    <span>{item.badge}</span>
                  </div>
                )}

                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                  <div>
                    <h3 className="font-cinzel text-xl sm:text-2xl font-black text-[#ffffff] drop-shadow-md">
                      {item.name}
                    </h3>
                  </div>
                  <div className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#e5c158] to-[#b38b29] text-[#0c0d10] font-cinzel text-lg font-black shadow-lg">
                    {item.price} <span className="text-xs font-sans">DH</span>
                  </div>
                </div>
              </div>

              {/* Formula content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                {item.description && (
                  <p className="text-xs sm:text-sm text-[#b0aba0] italic">
                    « {item.description} »
                  </p>
                )}

                {item.itemsIncluded && item.itemsIncluded.length > 0 && (
                  <div className="bg-[#0e0f15] p-4 rounded-xl border border-[#d4af37]/15 space-y-2">
                    <span className="text-[11px] uppercase tracking-wider font-bold text-[#d4af37] block">
                      Composition de la formule :
                    </span>
                    <ul className="space-y-1.5">
                      {item.itemsIncluded.map((comp, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#ddd8cd]">
                          <Check className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                          <span>{comp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-2 flex items-center justify-between text-xs text-[#8c887e]">
                  <span>Servi frais & à la minute</span>
                  <span className="text-[#d4af37] font-semibold">Formule complète</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 4. GRID LAYOUT (e.g. Extras) */}
      {category.layout === 'grid' && (
        <div className="bg-[#12131a]/90 p-6 sm:p-8 rounded-2xl border border-[#d4af37]/25 shadow-xl">
          <p className="text-xs sm:text-sm text-[#a8a49a] mb-6 font-light">
            Ajoutez vos suppléments préférés pour personnaliser vos crêpes, petits déjeuners ou pauses gourmandes.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {items.map((extra) => (
              <div
                key={extra.id}
                className="p-3.5 rounded-xl bg-[#171822] border border-white/5 hover:border-[#d4af37]/40 flex items-center justify-between gap-2 group transition-all"
              >
                <span className="text-xs sm:text-sm font-medium text-[#ede9df] group-hover:text-[#e5c158] transition-colors truncate">
                  {extra.name}
                </span>
                <span className="font-cinzel text-xs sm:text-sm font-bold text-[#e5c158] bg-[#0c0d10] px-2 py-0.5 rounded border border-[#d4af37]/25 shrink-0">
                  {extra.price} DH
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
