import { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, Menu, X, Coffee } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';
import { TitanicShipIcon } from './TitanicShipIcon';

interface HeaderProps {
  onCallClick: () => void;
}

export function Header({ onCallClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#hero' },
    { name: 'À Propos', href: '#a-propos' },
    { name: 'Notre Menu', href: '#menu' },
    { name: 'Brunchs', href: '#brunchs' },
    { name: 'Desserts', href: '#desserts' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#090a0d]/95 backdrop-blur-md border-b border-[#d4af37]/20 py-3 shadow-2xl'
            : 'bg-gradient-to-b from-[#090a0d]/90 via-[#090a0d]/60 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Brand */}
          <a
            href="#hero"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Café Titanic Accueil"
          >
            <div className="w-10 h-10 rounded-full border border-[#d4af37]/40 bg-[#14151a] flex items-center justify-center p-1.5 shadow-[0_0_15px_rgba(212,175,55,0.15)] group-hover:border-[#d4af37] transition-colors">
              <TitanicShipIcon className="w-full h-full text-[#d4af37]" />
            </div>
            <div>
              <span className="font-cinzel text-lg sm:text-xl font-bold tracking-wider text-gold-gradient block">
                {CAFE_INFO.name}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#a8a59d] font-medium block">
                {CAFE_INFO.since} • Rabat
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#d3cfc7] hover:text-[#e5c158] transition-colors tracking-wide relative group py-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#d4af37] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Quick Actions */}
          <div className="flex items-center gap-3">
            <a
              href={`tel:${CAFE_INFO.phoneRaw}`}
              onClick={(e) => {
                // allow native tel link, but also track
              }}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#d4af37]/60 bg-[#16171d] hover:bg-[#d4af37] text-[#f4eedb] hover:text-[#0c0d10] text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-md group"
            >
              <Phone className="w-3.5 h-3.5 text-[#d4af37] group-hover:text-[#0c0d10] transition-colors" />
              <span>{CAFE_INFO.phone}</span>
            </a>

            <a
              href="#menu"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#d4af37] to-[#b38b29] text-[#090a0d] text-xs font-bold uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all shadow-lg"
            >
              <Coffee className="w-3.5 h-3.5 text-[#090a0d]" />
              <span>Menu</span>
            </a>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Ouvrir le menu"
              className="md:hidden p-2 rounded-lg bg-[#14151a] border border-[#d4af37]/30 text-[#e5c158] hover:bg-[#1f2027] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden bg-[#090a0d]/95 backdrop-blur-xl pt-20 px-6 pb-8 flex flex-col justify-between animate-fadeIn">
          <div className="space-y-4 pt-4">
            <div className="text-center pb-4 border-b border-[#d4af37]/15">
              <TitanicShipIcon className="w-14 h-14 mx-auto text-[#d4af37] mb-2" />
              <h2 className="font-cinzel text-xl font-bold text-gold-gradient">{CAFE_INFO.name}</h2>
              <p className="text-xs text-[#a8a59d] mt-1">{CAFE_INFO.slogan}</p>
            </div>

            <nav className="flex flex-col gap-2 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-xl bg-[#14151a]/60 border border-[#d4af37]/10 hover:border-[#d4af37]/40 text-base font-medium text-[#f3f1ea] flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <span className="text-[#d4af37] text-xs">→</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-3 pt-6 border-t border-[#d4af37]/15">
            <a
              href={`tel:${CAFE_INFO.phoneRaw}`}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#d4af37] text-[#0c0d10] font-bold text-sm uppercase tracking-wider shadow-lg"
            >
              <Phone className="w-4 h-4" />
              <span>Appeler ({CAFE_INFO.phone})</span>
            </a>

            <div className="flex items-center justify-center gap-4 text-xs text-[#a8a59d]">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#d4af37]" /> {CAFE_INFO.openingHours}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#d4af37]" /> {CAFE_INFO.address}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
