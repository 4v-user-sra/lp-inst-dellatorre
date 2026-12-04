import { ArrowDown, MessageCircle } from "lucide-react";
import { METRICS } from "../data/dellatorre";
import { buildWhatsAppUrl } from "../utils/contactForm";

export function HeroSection() {
  return (
    <>
      {/* 01 · HERO SECTION */}
      <section id="topo" className="hero-bg py-14 sm:py-24 md:py-32 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-[11.5px] sm:text-[12px] font-bold tracking-[2.5px] text-[#FFC20E] uppercase">
            PALMAS – TO · ENTREGA NACIONAL
          </div>

          <h1 className="font-display-saira font-black text-[34px] sm:text-[52px] md:text-[64px] leading-[0.98] mt-4 max-w-[780px] uppercase text-white">
            Máquinas pesadas prontas para operar.
          </h1>

          <p className="text-[15.5px] sm:text-[17px] leading-[1.6] text-[#E0E0E0] max-w-[580px] mt-5">
            +40 equipamentos revisados em pátio próprio — compra direta com os
            donos, vistoria por vídeo e{" "}
            <strong className="text-white font-semibold">
              frete de retorno até 50% menor
            </strong>
            .
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-8">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-[15px] px-6 py-4 rounded-md transition-colors"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>Consultar estoque no WhatsApp</span>
            </a>

            <a
              href="#estoque"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border-2 border-[#FFC20E] text-[#FFC20E] hover:bg-[#FFC20E] hover:text-[#0D0D0D] font-bold text-[15px] px-6 py-[14px] rounded-md transition-colors"
            >
              <span>Ver categorias</span>
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* FAIXA DE AUTORIDADE INSTITUCIONAL */}
      <section
        aria-label="Indicadores de autoridade"
        className="bg-[#FFC20E] text-[#0D0D0D]"
      >
        <div className="max-w-[1200px] mx-auto px-6 py-9 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {METRICS.map((metric) => (
            <div key={metric.value}>
              <div className="font-display-saira font-black text-[30px] sm:text-[38px] leading-none">
                {metric.value}
              </div>
              <div className="text-[13px] sm:text-[13.5px] font-semibold mt-1.5 leading-snug">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
