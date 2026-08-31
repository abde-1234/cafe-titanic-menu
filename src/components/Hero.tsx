import { Coffee, Heart, Armchair, Phone, MapPin, Clock, ArrowDown, Sparkles } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';
import { TitanicShipIcon } from './TitanicShipIcon';

interface HeroProps {
  onOrderClick?: () => void;
}

export function Hero({ onOrderClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] pt-24 pb-16 flex flex-col justify-center items-center overflow-hidden bg-radial-vignette"
    >
      {/* Background Subtle Ambience Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[750px] h-[350px] bg-[#d4af37]/10 blur-[130px] rounded-full pointer-events-none" />

      {/* Decorative Golden Corner Accents */}
      <div className="hidden lg:block absolute top-28 left-8 w-24 h-24 border-t border-l border-[#d4af37]/20 pointer-events-none" />
      <div className="hidden lg:block absolute top-28 right-8 w-24 h-24 border-t border-r border-[#d4af37]/20 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 w-full">
        {/* Brand Crest */}
        <div className="inline-flex flex-col items-center mb-4 sm:mb-6">
          <div className="p-3 rounded-full border border-[#d4af37]/30 bg-[#121319]/80 shadow-[0_0_30px_rgba(212,175,55,0.2)] mb-3">
            <TitanicShipIcon className="w-16 h-10 sm:w-20 sm:h-12 text-[#d4af37]" />
          </div>
          <span className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-[#d4af37] border-y border-[#d4af37]/30 py-1 px-4">
            — {CAFE_INFO.since} —
          </span>
        </div>

        {/* Welcome Headline */}
        <div className="space-y-2 mb-4">
          <p className="font-playfair italic text-lg sm:text-2xl text-[#f4eedb]/90 tracking-wide">
            Bienvenue au
          </p>
          <h1 className="font-cinzel text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-wider text-gold-gradient drop-shadow-md">
            {CAFE_INFO.name}
          </h1>
        </div>

        {/* Tagline */}
        <p className="text-base sm:text-xl text-[#d0ccc4] font-light max-w-2xl mx-auto mb-8 tracking-wide">
          « {CAFE_INFO.tagline} »
        </p>

        {/* Hero Visual Mockup matching the menu cup with golden saucer */}
        <div className="relative max-w-md mx-auto mb-10 group">
          <div className="relative rounded-2xl overflow-hidden border border-[#d4af37]/35 shadow-[0_10px_40px_rgba(0,0,0,0.8),0_0_25px_rgba(212,175,55,0.15)] bg-[#14151b]">
            <img
              src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1000&q=80"
              alt="Café Titanic Espresso et Latte Art"
              referrerPolicy="no-referrer"
              className="w-full h-56 sm:h-64 object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90"
            />
            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#090a0d] via-transparent to-black/30" />
            
            {/* Floating Tag in Hero Image */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#0e0f14]/85 backdrop-blur-md border border-[#d4af37]/30">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#d4af37]" />
                <span className="text-xs font-semibold text-[#f5ebd2] tracking-wide">
                  L'Escale du Bon Goût
                </span>
              </div>
              <span className="text-[11px] font-medium text-[#d4af37]">Rabat, Maroc</span>
            </div>
          </div>
        </div>

        {/* Value Badges (From the original menu) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-3xl mx-auto mb-10">
          <div className="p-4 rounded-xl bg-[#121319]/90 border border-[#d4af37]/20 flex items-center sm:flex-col sm:text-center gap-3 sm:gap-2 shadow-md">
            <div className="w-10 h-10 rounded-full bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37] shrink-0">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xs sm:text-sm font-bold text-[#f5ebd2]">Produits frais</h2>
              <p className="text-[11px] text-[#a5a198]">et de qualité supérieure</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#121319]/90 border border-[#d4af37]/20 flex items-center sm:flex-col sm:text-center gap-3 sm:gap-2 shadow-md">
            <div className="w-10 h-10 rounded-full bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37] shrink-0">
              <Heart className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xs sm:text-sm font-bold text-[#f5ebd2]">Service rapide</h2>
              <p className="text-[11px] text-[#a5a198]">et toujours chaleureux</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#121319]/90 border border-[#d4af37]/20 flex items-center sm:flex-col sm:text-center gap-3 sm:gap-2 shadow-md">
            <div className="w-10 h-10 rounded-full bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37] shrink-0">
              <Armchair className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xs sm:text-sm font-bold text-[#f5ebd2]">Ambiance cosy</h2>
              <p className="text-[11px] text-[#a5a198]">et cadre confortable</p>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto mb-10">
          <a
            href="#menu"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#e5c158] via-[#d4af37] to-[#b38b29] text-[#090a0d] font-bold text-sm uppercase tracking-wider shadow-[0_4px_20px_rgba(212,175,55,0.35)] hover:shadow-[0_6px_25px_rgba(212,175,55,0.5)] hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            <span>Consulter le Menu</span>
            <ArrowDown className="w-4 h-4" />
          </a>

          <a
            href={`tel:${CAFE_INFO.phoneRaw}`}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#16171e] hover:bg-[#1f212a] border border-[#d4af37]/50 text-[#f5ebd2] font-semibold text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-md"
          >
            <Phone className="w-4 h-4 text-[#d4af37]" />
            <span>Appeler ({CAFE_INFO.phone})</span>
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-transparent hover:bg-[#121319] border border-white/15 text-[#cdc9c1] text-xs font-medium uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
          >
            <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Nous trouver</span>
          </a>
        </div>

        {/* Live Info Strip */}
        <div className="inline-flex flex-wrap items-center justify-center gap-4 sm:gap-8 px-6 py-2.5 rounded-full bg-[#101117]/80 border border-[#d4af37]/20 text-xs text-[#a8a49a]">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>Ouvert aujourd'hui : <strong className="text-[#f5ebd2]">{CAFE_INFO.openingHours}</strong></span>
          </span>
          <span className="hidden sm:inline text-zinc-600">|</span>
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
            <span>{CAFE_INFO.address}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
