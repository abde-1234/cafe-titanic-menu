import { Phone, ArrowUp, Coffee } from 'lucide-react';
import { CAFE_INFO } from '../data/menuData';

export function FloatingCallButton() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:hidden">
      {/* Floating Direct Call Button */}
      <a
        href={`tel:${CAFE_INFO.phoneRaw}`}
        aria-label="Appeler Café Titanic"
        className="flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-[#e5c158] to-[#b38b29] text-[#090a0d] font-bold text-xs uppercase tracking-wider shadow-[0_4px_25px_rgba(212,175,55,0.5)] active:scale-95 transition-all"
      >
        <Phone className="w-4 h-4 text-[#090a0d] animate-bounce" />
        <span>Appeler</span>
      </a>
    </div>
  );
}
