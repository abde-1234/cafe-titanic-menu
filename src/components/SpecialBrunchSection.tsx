import { Sparkles, CheckCircle2, Phone, Utensils } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';

export function SpecialBrunchSection() {
  const brunchCombos = [
    {
      name: 'Brunch Candy',
      price: 60,
      badge: 'Le Gourmand Doux',
      desc: 'Idéal pour combler une envie sucrée avec ses crêpes dorées et pancakes moelleux.',
      image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=700&q=80',
      items: [
        'Boisson chaude au choix',
        '1 Crêpe au Nutella',
        '1 Pancake au Pistache',
        'Mini Jus d’Orange frais',
        'Mini Salade de Fruits de saison',
        'Bouteille d’Eau 33cl',
      ],
    },
    {
      name: 'Brunch Bulking',
      price: 65,
      badge: 'Énergie & Terroir',
      desc: 'Un festin protéiné et réconfortant avec une authentique M9ila marocaine.',
      image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=700&q=80',
      items: [
        'Boisson chaude au choix',
        'M9ila à la Viande Hachée + Pain frais',
        'Fromage rouge fondant',
        'Mini Jus d’Orange frais',
        'Mini Salade de Fruits',
        'Bouteille d’Eau 33cl',
      ],
    },
    {
      name: 'Brunch Healthy',
      price: 70,
      badge: 'Signature Bien-Être',
      desc: 'Fraîcheur nordique et avocat pour un repas équilibré et savoureux.',
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=80',
      items: [
        'Boisson chaude au choix',
        'Salade Variée croquante',
        '1 Toast grillé à l’Avocat + Saumon Fumé',
        'Mini Jus d’Orange frais',
        'Mini Salade de Fruits',
        'Bouteille d’Eau 33cl',
      ],
      highlight: true,
    },
    {
      name: 'Brunch Spécial',
      price: 75,
      badge: 'Prestige Titanic',
      desc: 'Le summum de la gourmandise avec son omelette dorée aux crevettes.',
      image: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=700&q=80',
      items: [
        'Boisson chaude au choix',
        '2 Œufs Omelette aux Crevettes',
        'Olives Noires + Pain frais',
        'Mini Jus d’Orange frais',
        'Bouteille d’Eau 33cl',
      ],
      highlight: true,
    },
  ];

  return (
    <section className="py-16 bg-[#090a0e] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 text-xs font-bold text-[#e5c158] uppercase tracking-wider mb-3">
            <Utensils className="w-3.5 h-3.5" />
            <span>Formules Complètes</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl font-extrabold text-[#f5ebd2]">
            L'Expérience Brunch Titanic
          </h2>
          <p className="text-xs sm:text-sm text-[#aba79c] mt-2 font-light">
            Chaque formule est une symphonie de saveurs complétée d'une boisson chaude, d'un jus frais et d'une bouteille d'eau.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {brunchCombos.map((brunch, idx) => (
            <div
              key={idx}
              className={`rounded-3xl overflow-hidden bg-[#13141d] border transition-all duration-300 flex flex-col justify-between shadow-2xl ${
                brunch.highlight
                  ? 'border-[#d4af37] ring-1 ring-[#d4af37]/50 shadow-[0_0_35px_rgba(212,175,55,0.2)]'
                  : 'border-[#d4af37]/25 hover:border-[#d4af37]/60'
              }`}
            >
              {/* Image & Price Header */}
              <div className="relative h-60 sm:h-64 overflow-hidden">
                <img
                  src={brunch.image}
                  alt={brunch.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#13141d] via-[#13141d]/30 to-black/40" />

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-[#0c0d10]/90 backdrop-blur-md border border-[#d4af37]/50 text-xs font-bold text-[#f5ebd2] shadow">
                    {brunch.badge}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <h3 className="font-cinzel text-2xl font-black text-white drop-shadow">
                      {brunch.name}
                    </h3>
                  </div>
                  <div className="px-4 py-2 rounded-2xl bg-gradient-to-r from-[#e5c158] to-[#b38b29] text-[#0a0a0d] font-cinzel text-xl font-extrabold shadow-lg">
                    {brunch.price} DH
                  </div>
                </div>
              </div>

              {/* Items List */}
              <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                <p className="text-xs sm:text-sm text-[#b8b3a7] font-light leading-relaxed">
                  {brunch.desc}
                </p>

                <div className="bg-[#0b0c10] p-5 rounded-2xl border border-[#d4af37]/15 space-y-3">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#d4af37] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Inclus dans votre formule :
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {brunch.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#ded9cd]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                        <span className="leading-tight">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-white/5">
                  <span className="text-xs text-[#8c887e]">Disponible toute la journée</span>
                  <a
                    href={`tel:${CAFE_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#e5c158] hover:text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Commander ({CAFE_INFO.phone})</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
