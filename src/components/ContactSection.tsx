import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import {
  BRAZILIAN_STATES,
  BUSINESS_HOURS,
  COMPANY_CNPJ,
  COMPANY_LEGAL_NAME,
  GOOGLE_MAPS_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LANDLINE_DISPLAY,
  WHATSAPP_DISPLAY,
  YARD_LOCATION_FULL,
} from "../data/dellatorre";
import {
  buildWhatsAppUrl,
  validateQuickLead,
  type QuickLeadErrors,
  type QuickLeadValues,
} from "../utils/contactForm";

interface ContactSectionProps {
  values: QuickLeadValues;
  onChange: (nextValues: QuickLeadValues) => void;
  onReset: () => void;
}

export function ContactSection({
  values,
  onChange,
  onReset,
}: ContactSectionProps) {
  const [errors, setErrors] = useState<QuickLeadErrors>({});
  const [preparedLead, setPreparedLead] = useState<QuickLeadValues | null>(null);

  function updateField<K extends keyof QuickLeadValues>(
    field: K,
    value: QuickLeadValues[K]
  ) {
    onChange({ ...values, [field]: value });
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateQuickLead(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setPreparedLead(values);
  }

  function handleResetDispatch() {
    setPreparedLead(null);
    setErrors({});
    onReset();
  }

  return (
    <section id="contato" className="bg-[#0D0D0D] text-white py-24 md:py-28 px-6">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <div className="min-w-0">
          <div className="text-[11.5px] font-bold tracking-[3px] text-[#FFC20E] uppercase">
            LOCALIZAÇÃO E CONTATO
          </div>
          <h2 className="font-display-saira font-black text-[32px] md:text-[42px] leading-[1.04] mt-3 uppercase">
            Fale direto com o pátio em Palmas
          </h2>
          <p className="text-[16px] leading-[1.6] text-[#D6D6D6] mt-4 max-w-[480px]">
            Peça vídeos da máquina, agende visita com seu mecânico ou simule o
            frete de retorno sem burocracia.
          </p>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 mt-7 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-[15px] px-6 py-4 rounded-md transition-colors"
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span>Falar no WhatsApp</span>
          </a>

          <div className="mt-8 text-[14px] leading-[1.85] text-[#BDBDBD] space-y-2">
            <div className="flex items-start gap-2.5">
              <MapPin size={16} className="text-[#FFC20E] shrink-0 mt-1" aria-hidden="true" />
              <span>{YARD_LOCATION_FULL}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock size={16} className="text-[#FFC20E] shrink-0 mt-1" aria-hidden="true" />
              <span>{BUSINESS_HOURS}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck size={16} className="text-[#FFC20E] shrink-0 mt-1" aria-hidden="true" />
              <span>
                {COMPANY_LEGAL_NAME} · CNPJ {COMPANY_CNPJ}
              </span>
            </div>
            <div className="pt-1">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FFC20E] hover:text-[#FFD54F] transition-colors font-semibold"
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

          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 rounded-lg border border-[#2A2A2A] bg-[#161616] hover:border-[#FFC20E] transition-colors p-5 flex items-center justify-between gap-4 group"
          >
            <div>
              <div className="text-[11px] font-bold tracking-[2px] text-[#FFC20E] uppercase">
                POLO DAS CONCESSIONÁRIAS · TO-050
              </div>
              <div className="text-[15px] font-bold text-white mt-1">
                Abrir rota no Google Maps
              </div>
            </div>
            <ExternalLink
              size={18}
              className="text-[#FFC20E] shrink-0"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Formulário Enxuto para WhatsApp */}
        <div className="bg-white text-[#0D0D0D] rounded-[10px] p-7 sm:p-9">
          {preparedLead ? (
            <div className="py-3 space-y-5" role="status" aria-live="polite">
              <div className="inline-flex items-center gap-2.5 text-[#0D0D0D]">
                <CheckCircle2
                  size={26}
                  className="text-[#16A34A] shrink-0"
                  aria-hidden="true"
                />
                <h3 className="font-bold text-[20px]">
                  Atendimento pronto
                </h3>
              </div>

              <p className="text-[14.5px] leading-relaxed text-[#3A3A3A]">
                Clique abaixo para enviar sua solicitação direto no WhatsApp da
                Dellatorre em Palmas.
              </p>

              <div className="bg-[#F4F4F2] border border-[#E2E2DE] rounded-md p-4 text-[13.5px] space-y-1 text-[#3A3A3A]">
                <div>
                  <strong className="text-[#0D0D0D]">Nome:</strong>{" "}
                  {preparedLead.name}
                </div>
                <div>
                  <strong className="text-[#0D0D0D]">Cidade/UF:</strong>{" "}
                  {preparedLead.city} – {preparedLead.state}
                </div>
                <div>
                  <strong className="text-[#0D0D0D]">Interesse:</strong>{" "}
                  {preparedLead.need}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(preparedLead)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 h-[50px] rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-[14.5px] px-5 transition-colors"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>Abrir WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={handleResetDispatch}
                  className="inline-flex items-center justify-center h-[50px] rounded-md bg-[#0D0D0D] hover:bg-[#222222] text-[#FFC20E] font-bold text-[14px] px-5 transition-colors cursor-pointer"
                >
                  Editar
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-4"
            >
              <h3 className="font-bold text-[20px] text-[#0D0D0D]">
                Atendimento rápido no WhatsApp
              </h3>

              <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
                <span>Nome *</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Seu nome"
                  value={values.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  className={`h-[46px] border rounded-md px-3 bg-white text-[#0D0D0D] focus:outline-none focus:border-[#0D0D0D] ${
                    errors.name ? "border-[#B91C1C]" : "border-[#CFCFCB]"
                  }`}
                />
                {errors.name && (
                  <span className="text-[12px] font-medium text-[#B91C1C]">
                    {errors.name}
                  </span>
                )}
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-3.5">
                <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
                  <span>Estado *</span>
                  <select
                    name="state"
                    value={values.state}
                    onChange={(e) => updateField("state", e.target.value)}
                    aria-invalid={Boolean(errors.state)}
                    className={`h-[46px] border rounded-md px-2.5 bg-white text-[#0D0D0D] focus:outline-none focus:border-[#0D0D0D] ${
                      errors.state ? "border-[#B91C1C]" : "border-[#CFCFCB]"
                    }`}
                  >
                    <option value="">UF</option>
                    {BRAZILIAN_STATES.map((uf) => (
                      <option key={uf} value={uf}>
                        {uf}
                      </option>
                    ))}
                  </select>
                  {errors.state && (
                    <span className="text-[12px] font-medium text-[#B91C1C]">
                      {errors.state}
                    </span>
                  )}
                </label>

                <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
                  <span>Cidade *</span>
                  <input
                    type="text"
                    name="city"
                    autoComplete="address-level2"
                    placeholder="Sua cidade"
                    value={values.city}
                    onChange={(e) => updateField("city", e.target.value)}
                    aria-invalid={Boolean(errors.city)}
                    className={`h-[46px] border rounded-md px-3 bg-white text-[#0D0D0D] focus:outline-none focus:border-[#0D0D0D] ${
                      errors.city ? "border-[#B91C1C]" : "border-[#CFCFCB]"
                    }`}
                  />
                  {errors.city && (
                    <span className="text-[12px] font-medium text-[#B91C1C]">
                      {errors.city}
                    </span>
                  )}
                </label>
              </div>

              <label className="flex flex-col gap-1.5 text-[13px] font-semibold">
                <span>O que procura? *</span>
                <textarea
                  name="need"
                  rows={3}
                  placeholder="Ex.: Pá carregadeira + cotação de frete"
                  value={values.need}
                  onChange={(e) => updateField("need", e.target.value)}
                  aria-invalid={Boolean(errors.need)}
                  className={`border rounded-md px-3 py-2.5 resize-y bg-white text-[#0D0D0D] focus:outline-none focus:border-[#0D0D0D] ${
                    errors.need ? "border-[#B91C1C]" : "border-[#CFCFCB]"
                  }`}
                />
                {errors.need && (
                  <span className="text-[12px] font-medium text-[#B91C1C]">
                    {errors.need}
                  </span>
                )}
              </label>

              <button
                type="submit"
                className="h-[50px] border-0 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-[15px] cursor-pointer transition-colors inline-flex items-center justify-center gap-2 mt-1"
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>Enviar no WhatsApp</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
