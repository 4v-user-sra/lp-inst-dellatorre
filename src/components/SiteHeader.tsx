import { useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  NAV_LINKS,
  WHATSAPP_DISPLAY,
  YARD_LOCATION_SHORT,
} from "../data/dellatorre";
import { buildWhatsAppUrl } from "../utils/contactForm";

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* 00 · BARRA SUPERIOR ENXUTA */}
      <div className="bg-black border-b border-[#222222] text-[12px] text-[#9A9A9A]">
        <div className="max-w-[1200px] mx-auto px-6 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <span>{YARD_LOCATION_SHORT} · Entrega nacional</span>
          <div className="flex items-center gap-x-2">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#BDBDBD] hover:text-[#FFC20E] transition-colors"
            >
              {WHATSAPP_DISPLAY}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#BDBDBD] hover:text-[#FFC20E] transition-colors"
            >
              {INSTAGRAM_HANDLE}
            </a>
          </div>
        </div>
      </div>

      {/* 01 · HEADER FIXO */}
      <header className="bg-[#0D0D0D]/95 backdrop-blur-sm border-b border-[#222222] sticky top-0 z-30">
        <div className="max-w-[1200px] mx-auto px-6 py-3.5 flex items-center justify-between gap-6">
          <a
            href="#topo"
            className="no-underline flex flex-col leading-none focus-visible:outline-2 focus-visible:outline-[#FFC20E] focus-visible:outline-offset-4 rounded-sm shrink-0"
          >
            <span className="font-display-saira font-black text-[26px] text-white tracking-[0.5px]">
              DELLATORRE
            </span>
            <span className="text-[9.5px] font-bold tracking-[3px] text-[#FFC20E] mt-1">
              MÁQUINAS PESADAS
            </span>
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-7 text-[13.5px] font-semibold"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#E5E5E5] hover:text-[#FFC20E] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-[13px] px-4 py-2.5 rounded-md transition-colors whitespace-nowrap"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#2A2A2A] bg-[#161616] text-white hover:border-[#FFC20E] hover:text-[#FFC20E] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Menu móvel"
            className="lg:hidden border-t border-[#222222] bg-[#0D0D0D] px-6 py-4 flex flex-col gap-3"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-white hover:text-[#FFC20E] font-semibold text-[15px] py-1.5 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 sm:hidden inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-[14px] px-5 py-3.5 rounded-md transition-colors"
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>Falar no WhatsApp</span>
            </a>
          </nav>
        )}
      </header>
    </>
  );
}
