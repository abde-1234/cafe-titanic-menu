import { Sparkles, Award, UtensilsCrossed, Clock } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';
import { TitanicShipIcon } from './TitanicShipIcon';

export function AboutSection() {
  return (
    <section id="a-propos" className="py-20 bg-[#0c0d12] border-y border-[#d4af37]/15 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visual Composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#d4af37]/30 shadow-2xl bg-[#14151c]">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80"
                alt="Ambiance Café Titanic Rabat"
                referrerPolicy="no-referrer"
                className="w-full h-80 sm:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d12] via-transparent to-transparent" />
            </div>

            {/* Floating Experience Badge */}
            <div className="absolute -bottom-6 -right-2 sm:-right-6 bg-[#16171f] border border-[#d4af37]/50 rounded-2xl p-4 shadow-xl max-w-[200px]">
              <div className="flex items-center gap-2 mb-1">
                <Award className="w-5 h-5 text-[#d4af37]" />
                <span className="font-cinzel text-lg font-bold text-[#f5ebd2]">Depuis 2010</span>
              </div>
              <p className="text-[11px] text-[#a5a198]">
                Plus d'une décennie au service de l'excellence et du plaisir gourmand.
              </p>
            </div>
          </div>

          {/* Right Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-xs font-semibold text-[#d4af37] tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>À Propos du Café Titanic</span>
            </div>

            <h2 className="font-cinzel text-2xl sm:text-4xl font-bold text-[#f8f5ee] leading-tight">
              L'Escale Incontournable du Bon Goût à <span className="text-gold-gradient">Rabat</span>
            </h2>

            <p className="text-sm sm:text-base text-[#ccc7bc] leading-relaxed font-light">
              Né d’une véritable passion pour la convivialité et la gastronomie quotidienne, le{' '}
              <strong className="text-[#f5ebd2] font-semibold">CAFÉ TITANIC</strong> s’impose comme une adresse emblématique où se rencontrent les arômes d’un café d'exception, la fraîcheur de jus vitaminés pressés à la minute et des formules de brunch généreuses.
            </p>

            <p className="text-sm sm:text-base text-[#ccc7bc] leading-relaxed font-light">
              Que vous veniez pour un <strong className="text-[#f5ebd2]">petit déjeuner marocain traditionnel</strong> avec M’smen et Amlou, un <strong className="text-[#f5ebd2]">Brunch Healthy au saumon fumé</strong>, ou pour savourer notre fameux gâteau <strong className="text-[#f5ebd2]">Saint-Sébastien</strong>, chaque plat est préparé avec des ingrédients frais rigoureusement sélectionnés.
            </p>

            {/* 3 Key Pillar Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#12131a] border border-white/5">
                <UtensilsCrossed className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#f4eedb]">Cuisine & Pâtisserie Maison</h3>
                  <p className="text-[11px] text-[#9c978d] mt-0.5">Recettes généreuses élaborées au quotidien avec passion.</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#12131a] border border-white/5">
                <Clock className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#f4eedb]">Service Continu 7j/7</h3>
                  <p className="text-[11px] text-[#9c978d] mt-0.5">De 07h00 à 23h00, pour vos matins, pauses et soirées.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
