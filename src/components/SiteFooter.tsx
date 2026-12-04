import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import {
  CATALOG_FILTER_OPTIONS,
  COMPANY_CNPJ,
  COMPANY_LEGAL_NAME,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LANDLINE_DISPLAY,
  WHATSAPP_DISPLAY,
  YARD_LOCATION_SHORT,
  type CatalogFilterId,
} from "../data/dellatorre";
import { buildWhatsAppUrl } from "../utils/contactForm";

interface SiteFooterProps {
  onSelectCategoryFromFooter: (categoryId: CatalogFilterId) => void;
}

type LegalModalType = "privacy" | "terms" | null;

export function SiteFooter({ onSelectCategoryFromFooter }: SiteFooterProps) {
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  return (
    <>
      {/* 11 · RODAPÉ INSTITUCIONAL COMPLETO */}
      <footer className="bg-black border-t-4 border-[#FFC20E] pt-12 pb-8 px-6 text-[#BDBDBD] text-[13.5px]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 justify-between">
          <div>
            <div className="font-display-saira font-black text-[26px] text-white leading-none">
              DELLATORRE
            </div>
            <div className="text-[10px] font-bold tracking-[3px] text-[#FFC20E] mt-1.5">
              MÁQUINAS PESADAS
            </div>
            <p className="leading-[1.6] mt-4 text-[#BDBDBD]">
              Sede própria de 2.550 m² em Palmas/TO. Especialistas em compra,
              venda, troca e consignação de máquinas pesadas, tratores e
              caminhões com entrega para todo o Brasil.
            </p>
          </div>

          <div className="leading-[1.9]">
            <div className="text-white font-bold mb-1.5">Categorias no Pátio</div>
            <nav
              aria-label="Categorias do rodapé"
              className="flex flex-col items-start gap-1"
            >
              {CATALOG_FILTER_OPTIONS.filter((c) => c.id !== "todas").map(
                (category) => (
                  <a
                    key={category.id}
                    href="#estoque"
                    onClick={() => onSelectCategoryFromFooter(category.id)}
                    className="text-[#BDBDBD] hover:text-[#FFC20E] transition-colors"
                  >
                    {category.label}
                  </a>
                )
              )}
            </nav>
          </div>

          <div className="leading-[1.85]">
            <div className="text-white font-bold mb-1.5">
              Dados Empresariais Verificáveis
            </div>
            <div>
              <strong className="text-white">Razão Social:</strong>{" "}
              {COMPANY_LEGAL_NAME}
            </div>
            <div>
              <strong className="text-white">CNPJ:</strong> {COMPANY_CNPJ}
            </div>
            <div>
              <strong className="text-white">Sede Própria:</strong>{" "}
              {YARD_LOCATION_SHORT}
            </div>
            <div className="mt-1">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FFC20E] hover:text-[#FFD54F] transition-colors"
              >
                {WHATSAPP_DISPLAY}
              </a>{" "}
              · {LANDLINE_DISPLAY} ·{" "}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FFC20E] hover:text-[#FFD54F] transition-colors"
              >
                {INSTAGRAM_HANDLE}
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto mt-8 pt-5 border-t border-[#222222] flex flex-wrap justify-between gap-3 text-[12px] text-[#8A8A8A]">
          <span>
            © 2026 Dellatorre Máquinas Pesadas ({COMPANY_LEGAL_NAME}). Todos os
            direitos reservados.
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setLegalModal("privacy")}
              className="text-[#8A8A8A] hover:text-[#FFC20E] transition-colors cursor-pointer bg-transparent border-0 p-0 text-[12px]"
            >
              Política de Privacidade
            </button>
            <span aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => setLegalModal("terms")}
              className="text-[#8A8A8A] hover:text-[#FFC20E] transition-colors cursor-pointer bg-transparent border-0 p-0 text-[12px]"
            >
              Termos de Uso
            </button>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Sticky CTA */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com especialista no pátio agora"
        className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 w-[52px] h-[52px] sm:w-[60px] sm:h-[60px] rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white inline-flex items-center justify-center shadow-lg transition-transform hover:scale-105 z-40"
      >
        <MessageCircle size={25} strokeWidth={2} aria-hidden="true" />
      </a>

      {/* Legal Modal (Privacy / Terms) */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
        >
          <div className="bg-[#161616] border border-[#2A2A2A] rounded-lg max-w-[540px] w-full p-6 text-white shadow-2xl">
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#2A2A2A]">
              <h2
                id="legal-modal-title"
                className="font-display-saira font-extrabold text-[22px] uppercase text-[#FFC20E]"
              >
                {legalModal === "privacy"
                  ? "Política de Privacidade"
                  : "Termos de Uso"}
              </h2>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Fechar janela legal"
                className="text-[#BDBDBD] hover:text-white cursor-pointer p-1"
              >
                <X size={20} />
              </button>
            </div>

            {legalModal === "privacy" ? (
              <div className="mt-4 text-[14px] leading-relaxed text-[#D6D6D6] space-y-3">
                <p>
                  Os dados informados neste portal pela{" "}
                  <strong className="text-white">{COMPANY_LEGAL_NAME}</strong>{" "}
                  (CNPJ {COMPANY_CNPJ}) são utilizados exclusivamente para gerar
                  sua mensagem de atendimento comercial no WhatsApp, verificar
                  disponibilidade de pátio e calcular rotas de frete de retorno.
                </p>
                <p>
                  Não comercializamos nem compartilhamos seus dados pessoais com
                  terceiros. Dúvidas ou solicitações podem ser feitas pelo
                  WhatsApp {WHATSAPP_DISPLAY}.
                </p>
              </div>
            ) : (
              <div className="mt-4 text-[14px] leading-relaxed text-[#D6D6D6] space-y-3">
                <p>
                  Os equipamentos exibidos neste site refletem destaques reais do
                  pátio da <strong className="text-white">{COMPANY_LEGAL_NAME}</strong>{" "}
                  e estão sujeitos à confirmação de disponibilidade, vistoria
                  técnica ao vivo ou presencial e contrato formal de compra e
                  venda.
                </p>
                <p>
                  Para sua segurança, pagamentos são aceitos exclusivamente em
                  conta bancária jurídica oficial da {COMPANY_LEGAL_NAME} (CNPJ{" "}
                  {COMPANY_CNPJ}). Nunca realize depósitos em contas de
                  terceiros.
                </p>
              </div>
            )}

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="bg-[#FFC20E] hover:bg-[#FFD54F] text-[#0D0D0D] font-bold text-[14px] px-5 py-2.5 rounded-md cursor-pointer transition-colors"
              >
                Entendi
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
