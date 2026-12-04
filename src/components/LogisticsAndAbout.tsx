import { MapPin, MessageCircle, Truck } from "lucide-react";
import {
  COMPANY_CNPJ,
  COMPANY_LEGAL_NAME,
  LOGISTICS_ROUTES,
  SEGMENTS,
} from "../data/dellatorre";
import { buildCategoryWhatsAppUrl } from "../utils/contactForm";

interface LogisticsAndAboutProps {
  onSimulateFreight: () => void;
}

export function LogisticsAndAbout({ onSimulateFreight }: LogisticsAndAboutProps) {
  return (
    <>
      {/* 05 · LOGÍSTICA NACIONAL */}
      <section className="bg-[#0D0D0D] text-white py-24 md:py-28 px-6">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1 min-w-0">
            <img
              src="/images/patio-carregadeira.jpg"
              alt="Pá carregadeira no pátio próprio da Dellatorre na Marginal da TO-050 em Palmas"
              referrerPolicy="no-referrer"
              className="w-full h-[300px] sm:h-[380px] lg:h-[430px] object-cover rounded-lg bg-[#161616]"
            />
          </div>

          <div className="order-1 lg:order-2 min-w-0">
            <div className="text-[11.5px] font-bold tracking-[3px] text-[#FFC20E] uppercase">
              LOGÍSTICA NACIONAL
            </div>
            <h2 className="font-display-saira font-black text-[32px] md:text-[42px] leading-[1.04] mt-3 uppercase">
              Do Tocantins para todo o Brasil
            </h2>
            <p className="text-[16px] leading-[1.65] text-[#D6D6D6] mt-4">
              Mais de <strong className="text-white">90% das entregas</strong>{" "}
              atendem outros estados com{" "}
              <strong className="text-[#FFC20E]">frete de retorno</strong> em
              pranchas parceiras — reduzindo em até 50% o custo até a sua
              fazenda ou obra.
            </p>

            <div className="flex flex-wrap gap-2 mt-6">
              {LOGISTICS_ROUTES.map((route) => (
                <span
                  key={route}
                  className="inline-flex items-center gap-1.5 bg-[#161616] border border-[#2A2A2A] text-[#E0E0E0] text-[12.5px] font-semibold px-3 py-1.5 rounded-md"
                >
                  <MapPin size={12} className="text-[#FFC20E] shrink-0" aria-hidden="true" />
                  <span>{route}</span>
                </span>
              ))}
            </div>

            <div className="mt-7 bg-[#FFC20E] text-[#0D0D0D] rounded-lg p-5">
              <div className="flex items-center gap-2 font-bold text-[15px]">
                <Truck size={18} aria-hidden="true" />
                <span>Simule o frete até a sua cidade</span>
              </div>
              <div className="mt-3.5 flex flex-wrap gap-2.5">
                <a
                  href={buildCategoryWhatsAppUrl(
                    "Simular frete de retorno de prancha para minha cidade"
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0D0D0D] hover:bg-[#222222] text-[#FFC20E] font-bold text-[13.5px] px-4 py-2.5 rounded-md transition-colors"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>Cotar no WhatsApp</span>
                </a>
                <a
                  href="#contato"
                  onClick={onSimulateFreight}
                  className="inline-flex items-center border border-[#0D0D0D] text-[#0D0D0D] hover:bg-[#0D0D0D]/10 font-bold text-[13.5px] px-4 py-2.5 rounded-md transition-colors"
                >
                  Simular na página
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 · QUEM SOMOS */}
      <section id="sobre" className="bg-white text-[#0D0D0D] py-24 md:py-28 px-6">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1.04fr_0.96fr] gap-12 lg:gap-16 items-center">
          <div className="min-w-0">
            <div className="text-[11.5px] font-bold tracking-[3px] text-[#8A6A00] uppercase">
              QUEM SOMOS
            </div>
            <h2 className="font-display-saira font-black text-[32px] md:text-[42px] leading-[1.04] mt-3 uppercase">
              30 anos de tradição e pátio real
            </h2>
            <p className="text-[16px] leading-[1.65] text-[#3A3A3A] mt-4">
              A <strong>Dellatorre Máquinas Pesadas</strong> ({COMPANY_LEGAL_NAME}{" "}
              · CNPJ {COMPANY_CNPJ}) une três décadas de trajetória empresarial em
              Palmas/TO à curadoria técnica em máquinas e caminhões.
            </p>
            <p className="text-[16px] leading-[1.65] text-[#3A3A3A] mt-3.5">
              Na sede de <strong>2.550 m² na Marginal da TO-050</strong>, cada
              equipamento passa por revisão criteriosa e cada negócio é feito
              direto com os proprietários.
            </p>

            <div className="flex flex-wrap gap-2 mt-7">
              {SEGMENTS.map((segment) => (
                <span
                  key={segment}
                  className="bg-[#0D0D0D] text-white text-[12.5px] font-semibold px-3.5 py-2 rounded-md"
                >
                  {segment}
                </span>
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <img
              src="/images/mecanico-vistoria.jpg"
              alt="Mecânico realizando vistoria técnica no motor de uma máquina pesada"
              referrerPolicy="no-referrer"
              className="w-full h-[300px] sm:h-[380px] lg:h-[420px] object-cover rounded-lg bg-[#161616]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
