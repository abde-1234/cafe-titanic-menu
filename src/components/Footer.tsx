import { Phone, MapPin, Clock, ArrowUp, Heart } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';
import { TitanicShipIcon } from './TitanicShipIcon';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#06070a] border-t border-[#d4af37]/20 pt-16 pb-12 relative text-[#a39f95]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/5">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-[#d4af37]/40 bg-[#12131b] flex items-center justify-center p-2">
                <TitanicShipIcon className="w-full h-full text-[#d4af37]" />
              </div>
              <div>
                <h3 className="font-cinzel text-xl font-bold text-gold-gradient tracking-wider">
                  {CAFE_INFO.name}
                </h3>
                <p className="text-xs uppercase tracking-widest text-[#a8a59d]">
                  {CAFE_INFO.since}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#8f8b80] leading-relaxed max-w-sm font-light">
              « {CAFE_INFO.tagline} » — {CAFE_INFO.slogan}. Votre adresse de référence pour les cafés d’artisan, les jus pressés et les brunchs généreux à Rabat.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-cinzel text-sm font-bold uppercase tracking-wider text-[#f5ebd2]">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#hero" className="hover:text-[#d4af37] transition-colors">Accueil</a></li>
              <li><a href="#a-propos" className="hover:text-[#d4af37] transition-colors">À Propos</a></li>
              <li><a href="#menu" className="hover:text-[#d4af37] transition-colors">Notre Carte Complète</a></li>
              <li><a href="#brunchs" className="hover:text-[#d4af37] transition-colors">Nos Brunchs</a></li>
              <li><a href="#desserts" className="hover:text-[#d4af37] transition-colors">Nos Desserts & Pâtisseries</a></li>
              <li><a href="#contact" className="hover:text-[#d4af37] transition-colors">Contact & Horaires</a></li>
            </ul>
          </div>

          {/* Direct Info Column */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-cinzel text-sm font-bold uppercase tracking-wider text-[#f5ebd2]">
              Coordonnées
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
                <a href={`tel:${CAFE_INFO.phoneRaw}`} className="hover:text-white transition-colors font-medium">
                  {CAFE_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>{CAFE_INFO.openingHours}</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>{CAFE_INFO.address}</span>
              </li>
            </ul>

            <div className="pt-2">
              <a
                href={`tel:${CAFE_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#14151f] hover:bg-[#d4af37] text-[#f5ebd2] hover:text-[#090a0d] border border-[#d4af37]/30 text-xs font-bold uppercase tracking-wider transition-all"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Appeler le Café</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright & Scroll to top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#706c64]">
          <p>© {new Date().getFullYear()} {CAFE_INFO.name}. Tous droits réservés. {CAFE_INFO.slogan}.</p>

          <button
            onClick={scrollToTop}
            aria-label="Retour en haut"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#13141c] hover:bg-[#d4af37] text-[#aba69b] hover:text-[#0c0d10] border border-white/5 transition-all text-xs"
          >
            <span>Haut de page</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
