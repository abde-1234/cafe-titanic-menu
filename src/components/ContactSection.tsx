import { useState } from 'react';
import { Phone, MapPin, Clock, Navigation, Check, MessageSquare } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';
import { TitanicShipIcon } from './TitanicShipIcon';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(CAFE_INFO.phone);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-20 bg-[#090a0e] relative overflow-hidden">
      {/* Glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#d4af37]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/35 text-xs font-bold text-[#e5c158] uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>Informations & Contact</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl font-extrabold text-[#f5ebd2]">
            Venez Nous Rendre Visite
          </h2>
          <p className="text-xs sm:text-sm text-[#a8a49a] mt-2">
            Notre équipe vous accueille avec le sourire du matin au soir dans un cadre chaleureux et raffiné.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Card 1: Telephone */}
          <div className="p-6 rounded-3xl bg-[#13141d] border border-[#d4af37]/25 hover:border-[#d4af37]/60 transition-all flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-cinzel text-lg font-bold text-[#f5ebd2]">Téléphone & Commandes</h3>
                <p className="text-xs text-[#a09c91] mt-1 font-light">
                  Pour commander ou vous renseigner sur nos disponibilités.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 space-y-2">
              <a
                href={`tel:${CAFE_INFO.phoneRaw}`}
                className="block text-center py-2.5 rounded-xl bg-[#d4af37] hover:bg-[#e5c158] text-[#090a0d] font-bold text-sm tracking-wider uppercase transition-colors shadow-md"
              >
                Appeler {CAFE_INFO.phone}
              </a>
              <button
                onClick={handleCopyPhone}
                className="w-full text-center py-1 text-[11px] text-[#a5a198] hover:text-[#d4af37] transition-colors"
              >
                {copied ? '✓ Numéro copié !' : 'Copier le numéro'}
              </button>
            </div>
          </div>

          {/* Card 2: Horaires */}
          <div className="p-6 rounded-3xl bg-[#13141d] border border-[#d4af37]/25 hover:border-[#d4af37]/60 transition-all flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-cinzel text-lg font-bold text-[#f5ebd2]">Horaires d'Ouverture</h3>
                <p className="text-xs text-[#a09c91] mt-1 font-light">
                  Service continu 7 jours sur 7.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 space-y-2">
              <div className="flex items-center justify-between text-xs py-1">
                <span className="text-[#ded9cd]">Lundi – Dimanche</span>
                <span className="font-bold text-[#e5c158]">{CAFE_INFO.openingHours}</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-xs font-semibold w-full justify-center">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Ouvert Actuellement</span>
              </div>
            </div>
          </div>

          {/* Card 3: Adresse */}
          <div className="p-6 rounded-3xl bg-[#13141d] border border-[#d4af37]/25 hover:border-[#d4af37]/60 transition-all flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-cinzel text-lg font-bold text-[#f5ebd2]">Adresse & Accès</h3>
                <p className="text-xs text-[#a09c91] mt-1 font-light">
                  {CAFE_INFO.address}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 space-y-2">
              <a
                href="https://maps.google.com/?q=Rabat+Maroc+Cafe+Titanic"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#181924] hover:bg-[#202230] border border-[#d4af37]/30 text-[#f5ebd2] font-semibold text-xs uppercase tracking-wider transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Ouvrir dans Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
