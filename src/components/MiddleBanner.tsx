import { TitanicShipIcon } from './TitanicShipIcon';
import { CAFE_INFO } from '../data/menuData';

export function MiddleBanner() {
  return (
    <section className="py-16 relative overflow-hidden bg-[#0c0d12] border-y border-[#d4af37]/25">
      {/* Golden glow */}
      <div className="absolute inset-0 bg-radial-vignette opacity-80 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-6">
        <div className="inline-flex p-3 rounded-full border border-[#d4af37]/40 bg-[#14151e] shadow-[0_0_35px_rgba(212,175,55,0.2)]">
          <TitanicShipIcon className="w-16 h-10 sm:w-20 sm:h-12 text-[#d4af37]" />
        </div>

        <div className="space-y-2">
          <h2 className="font-cinzel text-3xl sm:text-5xl font-black tracking-widest text-gold-gradient">
            {CAFE_INFO.name}
          </h2>
          <p className="font-cinzel text-sm sm:text-base tracking-[0.3em] uppercase text-[#e5c158] font-bold">
            {CAFE_INFO.slogan}
          </p>
        </div>

        <div className="pt-2">
          <div className="inline-block px-8 py-3 rounded-xl border border-[#d4af37]/50 bg-[#161722] text-[#f5ebd2] font-cinzel text-sm sm:text-base font-bold tracking-widest uppercase shadow-md">
            MERCI DE VOTRE VISITE
          </div>
        </div>

        <p className="font-playfair italic text-2xl sm:text-3xl text-[#d4af37] font-semibold pt-1">
          À bientôt !
        </p>
      </div>
    </section>
  );
}
