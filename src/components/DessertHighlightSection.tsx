import { Cake, Sparkles, Heart } from 'lucide-react';
import { MENU_CATEGORIES } from '../data/menuData';

export function DessertHighlightSection() {
  const dessertCategory = MENU_CATEGORIES.find((c) => c.id === 'desserts');
  const dessertItems = dessertCategory ? dessertCategory.items : [];

  return (
    <section id="dessert-showcase" className="py-16 bg-[#0c0d13] border-t border-[#d4af37]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 text-xs font-bold text-[#e5c158] uppercase tracking-wider mb-3">
            <Cake className="w-3.5 h-3.5" />
            <span>Pâtisseries & Douceurs</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl font-extrabold text-[#f5ebd2]">
            L'Instant Sucré & Desserts Maison
          </h2>
          <p className="text-xs sm:text-sm text-[#aba79c] mt-2 font-light">
            Terminez votre repas en beauté ou accordez-vous une pause gourmande avec nos desserts préparés chaque jour.
          </p>
        </div>

        {/* Featured Giant Card for Saint-Sébastien & Tiramisu */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          {/* Main Hero Cake: Saint-Sébastien */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden bg-[#14151e] border border-[#d4af37]/40 shadow-2xl relative group flex flex-col justify-between">
            <div className="relative h-64 sm:h-80 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=80"
                alt="Gâteau Saint-Sébastien Café Titanic"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14151e] via-transparent to-transparent" />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0c0d10]/90 backdrop-blur-md border border-[#d4af37] text-xs font-bold text-[#f5ebd2]">
                ⭐ Signature du Chef
              </div>
              <div className="absolute bottom-4 right-4 px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#e5c158] to-[#b38b29] text-[#090a0d] font-cinzel text-lg font-black shadow-lg">
                35 DH
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-3">
              <h3 className="font-cinzel text-2xl font-bold text-[#f8f5ee]">
                Le Véritable Saint-Sébastien Basque
              </h3>
              <p className="text-xs sm:text-sm text-[#bab5a8] font-light leading-relaxed">
                Notre cheesecake basque brûlé à la perfection, au cœur ultra crémeux et fondant. Nappé selon votre envie d’un coulis de chocolat chaud ou caramel beurre salé.
              </p>
              <div className="pt-2 flex items-center gap-4 text-xs text-[#d4af37]">
                <span>✓ Fait maison</span>
                <span>✓ Texture fondante</span>
                <span>✓ Servi avec amour</span>
              </div>
            </div>
          </div>

          {/* Secondary Hero: Tiramisu & Café Gourmand */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-2xl overflow-hidden bg-[#14151e] border border-[#d4af37]/25 p-5 shadow-lg flex items-center gap-4 group hover:border-[#d4af37] transition-all">
              <img
                src="https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=300&q=80"
                alt="Tiramisu traditionnel"
                referrerPolicy="no-referrer"
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover shrink-0"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-cinzel text-base sm:text-lg font-bold text-[#f5ebd2]">Tiramisu</h4>
                  <span className="font-cinzel text-sm font-bold text-[#e5c158] bg-[#0c0d10] px-2.5 py-0.5 rounded border border-[#d4af37]/30">20 DH</span>
                </div>
                <p className="text-xs text-[#a09c91] mt-1 font-light">
                  Biscuits cuillère imbibés d'espresso corsé et mascarpone aérien.
                </p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden bg-[#14151e] border border-[#d4af37]/25 p-5 shadow-lg flex items-center gap-4 group hover:border-[#d4af37] transition-all">
              <img
                src="https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=300&q=80"
                alt="Café Gourmand"
                referrerPolicy="no-referrer"
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover shrink-0"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-cinzel text-base sm:text-lg font-bold text-[#f5ebd2]">Café Gourmand</h4>
                  <span className="font-cinzel text-sm font-bold text-[#e5c158] bg-[#0c0d10] px-2.5 py-0.5 rounded border border-[#d4af37]/30">30 DH</span>
                </div>
                <p className="text-xs text-[#a09c91] mt-1 font-light">
                  Un espresso d'artisan accompagné de 3 mignardises sucrées.
                </p>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden bg-[#14151e] border border-[#d4af37]/25 p-5 shadow-lg flex items-center gap-4 group hover:border-[#d4af37] transition-all">
              <img
                src="https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=300&q=80"
                alt="Banana Split"
                referrerPolicy="no-referrer"
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover shrink-0"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-cinzel text-base sm:text-lg font-bold text-[#f5ebd2]">Banana Split</h4>
                  <span className="font-cinzel text-sm font-bold text-[#e5c158] bg-[#0c0d10] px-2.5 py-0.5 rounded border border-[#d4af37]/30">30 DH</span>
                </div>
                <p className="text-xs text-[#a09c91] mt-1 font-light">
                  Banane fraîche, trio de crèmes glacées, chocolat chaud et chantilly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
