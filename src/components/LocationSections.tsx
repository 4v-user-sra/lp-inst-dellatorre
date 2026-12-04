import {
  Building2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Truck,
} from "lucide-react";
import {
  BUSINESS_HOURS,
  COMPANY_CNPJ,
  COMPANY_LEGAL_NAME,
  GOOGLE_MAPS_URL,
  YARD_LOCATION_FULL,
  YARD_LOCATION_SHORT,
} from "../data/dellatorre";
import { buildCategoryWhatsAppUrl } from "../utils/contactForm";

const GOOGLE_MAPS_EMBED_URL =
  "https://www.google.com/maps?q=Dellatorre+Maquinas+ASR+SE+65+Marginal+TO-050+Lote+56+Palmas+TO&t=&z=16&ie=UTF8&iwloc=&output=embed";

const LOCATION_HIGHLIGHTS = [
  {
    index: "01",
    icon: Building2,
    title: "Pátio próprio na Marginal TO-050",
    description:
      "Sede de 2.550 m² na ASR SE 65 (612 Sul), Lote 56, no Polo das Concessionárias em Palmas/TO, com fácil acesso para caminhões e pranchas.",
  },
  {
    index: "02",
    icon: Clock,
    title: "Portas abertas para vistoria",
    description:
      "Atendimento de segunda a sexta (08h às 18h) e sábados (08h às 13h). Você ou seu mecânico podem testar os equipamentos no pátio.",
  },
  {
    index: "03",
    icon: Truck,
    title: "Ponto central para todo o Brasil",
    description:
      "Localização estratégica no Tocantins para embarques com frete de retorno rumo ao MATOPIBA, Pará, Goiás, Mato Grosso e Nordeste.",
  },
] as const;

export function LocationSections() {
  return (
    <>
      {/* 10 · LOCALIZAÇÃO NO GOOGLE MAPS (APÓS O FAQ) */}
      <section
        id="localizacao"
        className="scroll-mt-24 bg-white text-[#0D0D0D] py-20 md:py-24 px-6 border-t border-[#E6E6E1]"
      >
        <div className="max-w-[1200px] mx-auto">
          <div className="text-[11.5px] font-bold tracking-[3px] text-[#8A6A00] uppercase">
            GOOGLE MAPS · SEDE PRÓPRIA
          </div>
          <h2 className="font-display-saira font-black text-[32px] md:text-[42px] leading-[1.04] mt-3 uppercase">
            Localização da loja em Palmas
          </h2>
          <p className="text-[15.5px] leading-[1.6] text-[#4A4A4A] mt-3 max-w-[660px]">
            Confira o ponto exato do pátio no mapa, consulte o endereço oficial
            e abra o trajeto direto na página do Google Maps.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-10 items-stretch">
            {/* Cartão de endereço + prévia da página do Google Maps */}
            <div className="lg:col-span-5 bg-[#F4F4F2] border border-[#E2E2DE] rounded-lg p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="text-[11px] font-bold tracking-[2px] text-[#8A6A00] uppercase">
                  ENDEREÇO OFICIAL
                </div>

                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 group inline-flex items-start gap-2.5 text-[#0D0D0D] hover:text-[#8A6A00] transition-colors"
                >
                  <MapPin
                    size={19}
                    className="text-[#8A6A00] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span className="font-bold text-[16.5px] leading-snug underline decoration-[#FFC20E] decoration-2 underline-offset-4">
                    {YARD_LOCATION_FULL}
                  </span>
                </a>

                <div className="mt-3 text-[13.5px] text-[#4A4A4A] space-y-1">
                  <div>{BUSINESS_HOURS}</div>
                  <div>
                    {COMPANY_LEGAL_NAME} · CNPJ {COMPANY_CNPJ}
                  </div>
                </div>

                {/* Prévia da página do Google Maps vinculada ao endereço */}
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir prévia da loja no Google Maps"
                  className="mt-6 block bg-white border border-[#DEDED8] hover:border-[#0D0D0D] rounded-lg overflow-hidden transition-colors group"
                >
                  <div className="px-3.5 py-2 bg-[#0D0D0D] text-white flex items-center justify-between gap-3 text-[11.5px]">
                    <span className="font-semibold text-[#FFC20E] truncate">
                      Google Maps · Prévia da página
                    </span>
                    <ExternalLink
                      size={13}
                      className="text-[#FFC20E] shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="p-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="font-bold text-[14.5px] text-[#0D0D0D] truncate">
                        Dellatorre Máquinas Pesadas
                      </div>
                      <div className="text-[12.5px] text-[#555555] mt-0.5 truncate">
                        {YARD_LOCATION_SHORT}
                      </div>
                      <div className="text-[12px] font-semibold text-[#8A6A00] mt-2 inline-flex items-center gap-1.5 group-hover:underline">
                        <Navigation size={13} aria-hidden="true" />
                        <span>Ver rota e detalhes no Google Maps</span>
                      </div>
                    </div>

                    <div className="w-16 h-16 shrink-0 rounded-md bg-[#EAEAE5] border border-[#DEDED8] flex flex-col items-center justify-center text-[#0D0D0D]">
                      <MapPin
                        size={22}
                        className="text-[#B91C1C]"
                        aria-hidden="true"
                      />
                      <span className="text-[10px] font-bold mt-0.5 tracking-wide uppercase text-[#555555]">
                        Maps
                      </span>
                    </div>
                  </div>
                </a>
              </div>

              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#0D0D0D] hover:bg-[#222222] text-[#FFC20E] font-bold text-[14px] px-5 py-3.5 rounded-md transition-colors whitespace-nowrap"
              >
                <Navigation size={16} aria-hidden="true" />
                <span>Abrir no Google Maps</span>
              </a>
            </div>

            {/* Prévia interativa do mapa */}
            <div className="lg:col-span-7 rounded-lg overflow-hidden border border-[#E2E2DE] bg-[#EAEAE5] min-h-[340px] lg:min-h-[420px]">
              <iframe
                title="Localização da Dellatorre Máquinas Pesadas no Google Maps"
                src={GOOGLE_MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[340px] lg:min-h-[420px] border-0 block"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* 11 · ONDE ESTAMOS LOCALIZADOS (ANTES DA CTA FINAL) */}
      <section
        id="onde-estamos"
        className="scroll-mt-24 bg-[#F4F4F2] text-[#0D0D0D] py-20 md:py-24 px-6 border-t border-[#E6E6E1]"
      >
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="text-[11.5px] font-bold tracking-[3px] text-[#8A6A00] uppercase">
                ONDE ESTAMOS LOCALIZADOS
              </div>
              <h2 className="font-display-saira font-black text-[32px] md:text-[42px] leading-[1.04] mt-3 uppercase">
                Visite o pátio na TO-050 em Palmas
              </h2>
              <p className="text-[15.5px] leading-[1.6] text-[#4A4A4A] mt-3 max-w-[660px]">
                Estrutura física permanente no corredor comercial de máquinas do
                Tocantins — aberta para inspeção presencial ou retirada em
                prancha.
              </p>
            </div>

            <a
              href={buildCategoryWhatsAppUrl(
                "Quero agendar uma visita presencial ao pátio na Marginal TO-050 em Palmas"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-[13.5px] px-5 py-3.5 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>Agendar visita no pátio</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
            {LOCATION_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.index}
                  className="bg-white border border-[#E2E2DE] rounded-lg p-7"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display-saira font-black text-[20px] text-[#8A6A00] tabular-nums">
                      {item.index}
                    </span>
                    <div className="w-10 h-10 rounded-md bg-[#F4F4F2] border border-[#E6E6E1] text-[#0D0D0D] flex items-center justify-center">
                      <Icon size={19} aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="font-bold text-[17.5px] text-[#0D0D0D] mt-4">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[#4A4A4A] mt-2">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
