import { Check, MessageCircle } from "lucide-react";
import { DIFFERENTIALS, STEPS } from "../data/dellatorre";
import { buildCategoryWhatsAppUrl } from "../utils/contactForm";

export function DifferentialsAndSteps() {
  return (
    <>
      {/* 03 · DIFERENCIAIS */}
      <section
        id="diferenciais"
        className="bg-[#0D0D0D] text-white py-24 md:py-28 px-6"
      >
        <div className="max-w-[1200px] mx-auto">
          <div className="text-[11.5px] font-bold tracking-[3px] text-[#FFC20E] uppercase">
            POR QUE A DELLATORRE
          </div>
          <h2 className="font-display-saira font-black text-[32px] md:text-[42px] leading-[1.04] mt-3 uppercase max-w-[700px]">
            Estrutura real e agilidade na negociação
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-11">
            {DIFFERENTIALS.map((item) => (
              <div
                key={item.title}
                className={`rounded-lg p-7 border ${
                  item.highlight
                    ? "bg-[#1A1812] border-[#FFC20E]"
                    : "bg-[#161616] border-[#2A2A2A]"
                }`}
              >
                <Check
                  size={24}
                  strokeWidth={2.2}
                  className="text-[#FFC20E]"
                  aria-hidden="true"
                />
                <h3 className="font-bold text-[17.5px] mt-4 text-white">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#BDBDBD] mt-2">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 · COMPRA SEGURA À DISTÂNCIA */}
      <section
        id="compra-segura"
        className="bg-white text-[#0D0D0D] py-24 md:py-28 px-6"
      >
        <div className="max-w-[1200px] mx-auto">
          <div className="text-[11.5px] font-bold tracking-[3px] text-[#8A6A00] uppercase">
            COMPRA SEGURA À DISTÂNCIA
          </div>
          <h2 className="font-display-saira font-black text-[32px] md:text-[42px] leading-[1.04] mt-3 uppercase max-w-[760px]">
            Do primeiro contato ao embarque em até 5 dias
          </h2>
          <p className="text-[15.5px] leading-[1.6] text-[#4A4A4A] mt-3 max-w-[600px]">
            Processo direto com vistoria ao vivo e pagamento apenas na conta
            oficial da empresa.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-11">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-[#F4F4F2] border border-[#E2E2DE] border-t-4 border-t-[#0D0D0D] rounded-lg p-7"
              >
                <div className="font-display-saira font-black text-[36px] leading-none text-[#0D0D0D]">
                  {step.number}
                </div>
                <h3 className="font-bold text-[17px] mt-4 text-[#0D0D0D]">
                  {step.title}
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#3A3A3A] mt-2">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <a
              href={buildCategoryWhatsAppUrl(
                "Quero iniciar atendimento consultivo para escolher uma máquina"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-[15px] px-6 py-4 rounded-md transition-colors"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>Iniciar atendimento no WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
