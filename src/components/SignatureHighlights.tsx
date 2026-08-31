import { Sparkles, ArrowRight, Flame, Heart, Award, Star } from 'lucide-react';

export function SignatureHighlights() {
  const highlights = [
    {
      title: 'Brunchs d’Exception',
      desc: 'Formules complètes avec boissons chaudes, jus frais, crêpes ou plats chauds.',
      badge: 'Coup de Cœur',
      price: 'Dès 60 DH',
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=80',
      anchor: '#brunchs',
    },
    {
      title: 'Jus 100% Frais',
      desc: 'Oranges pressées, avocat crémeux, mangue ensoleillée et notre Spécial Titanic.',
      badge: 'Vitamines & Fraîcheur',
      price: 'Dès 21 DH',
      image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=700&q=80',
      anchor: '#jus-frais',
    },
    {
      title: 'Desserts & Saint-Sébastien',
      desc: 'Tiramisu traditionnel, cheesecake fondant et gâteau basque brûlé.',
      badge: 'Plaisir Sucré',
      price: 'Dès 20 DH',
      image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=700&q=80',
      anchor: '#desserts',
    },
    {
      title: 'Petits Déjeuners Authentiques',
      desc: 'Formule Marocaine aux crêpes traditionnelles et Fassi à l’omelette Khlii.',
      badge: 'Saveurs du Terroir',
      price: 'Dès 24 DH',
      image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=700&q=80',
      anchor: '#petits-dejeuners',
    },
  ];

  return (
    <section className="py-16 bg-[#090a0d] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 text-xs font-semibold text-[#d4af37] tracking-wider uppercase mb-3">
            <Star className="w-3.5 h-3.5 fill-[#d4af37]" />
            <span>Les Incontournables</span>
          </div>
          <h2 className="font-cinzel text-2xl sm:text-4xl font-bold text-[#f5ebd2]">
            Nos Signatures Gourmandes
          </h2>
          <p className="text-sm text-[#aba79c] mt-2">
            Une sélection pensée pour combler vos envies à tout moment de la journée.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, idx) => (
            <a
              key={idx}
              href={item.anchor}
              className="group relative rounded-2xl overflow-hidden bg-[#13141b] border border-[#d4af37]/20 hover:border-[#d4af37]/60 transition-all duration-500 flex flex-col justify-between shadow-lg hover:-translate-y-1.5"
            >
              {/* Image Container */}
              <div className="relative h-48 sm:h-52 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-85 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#13141b] via-[#13141b]/30 to-transparent" />

                {/* Badge */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0c0d10]/90 backdrop-blur-md border border-[#d4af37]/40 text-[10px] font-bold text-[#f5ebd2] tracking-wide">
                  {item.badge}
                </div>

                {/* Price Pill */}
                <div className="absolute bottom-3 right-3 px-3 py-1 rounded-lg bg-[#d4af37] text-[#0c0d10] text-xs font-extrabold shadow-md">
                  {item.price}
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-cinzel text-lg font-bold text-[#f5ebd2] group-hover:text-gold-gradient transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#a39f94] mt-2 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-[#d4af37] font-semibold">
                  <span>Découvrir la carte</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
