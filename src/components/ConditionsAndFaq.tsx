import { useState } from "react";
import { ChevronDown, Instagram, MessageCircle } from "lucide-react";
import {
  DELIVERY_SHOWCASE,
  FAQ_ITEMS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  NEGOTIATION_CONDITIONS,
  TESTIMONIALS,
} from "../data/dellatorre";
import { buildCategoryWhatsAppUrl } from "../utils/contactForm";

interface ConditionsAndFaqProps {
  onSelectConsignment: () => void;
}

export function ConditionsAndFaq({
  onSelectConsignment,
}: ConditionsAndFaqProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <>
      {/* 07 · CONDIÇÕES COMERCIAIS */}
      <section className="bg-[#0D0D0D] text-white py-24 md:py-28 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-[11.5px] font-bold tracking-[3px] text-[#FFC20E] uppercase">
            NEGOCIAÇÃO TRANSPARENTE
          </div>
          <h2 className="font-display-saira font-black text-[32px] md:text-[42px] leading-[1.04] mt-3 uppercase">
            Pagamento, trocas e consignação
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-11">
            {NEGOTIATION_CONDITIONS.map((item) => (
              <div
                key={item.tag}
                className="bg-[#161616] border border-[#2A2A2A] border-t-4 border-t-[#FFC20E] rounded-lg p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="text-[11px] font-bold tracking-[2px] text-[#FFC20E] uppercase">
                    {item.tag}
                  </div>
                  <h3 className="font-bold text-[18px] mt-3 text-white">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[#BDBDBD] mt-2.5">
                    {item.description}
                  </p>
                </div>

                {item.ctaLabel && (
                  <div className="mt-5 pt-4 border-t border-[#2A2A2A]">
                    <a
                      href="#contato"
                      onClick={onSelectConsignment}
                      className="inline-flex items-center text-[13.5px] font-bold text-[#FFC20E] hover:text-[#FFD54F] transition-colors"
                    >
                      {item.ctaLabel}
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 08 · PROVA VIVA & INSTAGRAM */}
      <section className="bg-white text-[#0D0D0D] py-24 md:py-28 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="text-[11.5px] font-bold tracking-[3px] text-[#8A6A00] uppercase">
                ROTINA DO PÁTIO · {INSTAGRAM_HANDLE}
              </div>
              <h2 className="font-display-saira font-black text-[32px] md:text-[42px] leading-[1.04] mt-3 uppercase">
                Entregas pelo Brasil
              </h2>
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-[#FFC20E] text-[#0D0D0D] font-bold text-[13.5px] px-4 py-2.5 rounded-md transition-colors"
            >
              <Instagram size={16} aria-hidden="true" />
              <span>Seguir {INSTAGRAM_HANDLE}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-11">
            {DELIVERY_SHOWCASE.map((item) => (
              <figure
                key={item.id}
                className="relative h-[250px] rounded-lg overflow-hidden bg-[#161616] group"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/10"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <div className="text-[11px] font-bold tracking-[2px] text-[#FFC20E] uppercase">
                    {item.badge}
                  </div>
                  <div className="text-[14px] font-semibold leading-snug mt-1">
                    {item.caption}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
            {TESTIMONIALS.map((testimonial) => (
              <blockquote
                key={testimonial.id}
                className="bg-[#F4F4F2] rounded-lg p-7 m-0 border border-[#E2E2DE]"
              >
                <p className="text-[15px] leading-[1.6] text-[#0D0D0D] m-0">
                  {testimonial.quote}
                </p>
                <footer className="mt-4">
                  <div className="font-bold text-[13.5px] text-[#0D0D0D]">
                    {testimonial.author}
                  </div>
                  <div className="text-[12.5px] text-[#555555] mt-0.5">
                    {testimonial.context}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 09 · PERGUNTAS FREQUENTES */}
      <section
        id="duvidas"
        className="bg-[#F4F4F2] text-[#0D0D0D] py-24 md:py-28 px-6"
      >
        <div className="max-w-[1200px] mx-auto">
          <div className="text-[11.5px] font-bold tracking-[3px] text-[#8A6A00] uppercase">
            PERGUNTAS FREQUENTES
          </div>
          <h2 className="font-display-saira font-black text-[32px] md:text-[42px] leading-[1.04] mt-3 uppercase">
            Dúvidas rápidas
          </h2>

          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white border border-[#E2E2DE] rounded-lg overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FAFAF8] transition-colors"
                  >
                    <span className="font-bold text-[15.5px] text-[#0D0D0D]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={19}
                      className={`text-[#8A6A00] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-[14.5px] leading-[1.6] text-[#3A3A3A] border-t border-[#F0F0EC]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 bg-white border border-[#E2E2DE] rounded-lg p-6">
            <div className="text-[14.5px] font-semibold text-[#0D0D0D]">
              Quer agendar vídeo ao vivo ou tirar uma dúvida?
            </div>
            <a
              href={buildCategoryWhatsAppUrl(
                "Tenho uma dúvida sobre o estoque ou frete"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-[13.5px] px-5 py-3 rounded-md transition-colors"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
