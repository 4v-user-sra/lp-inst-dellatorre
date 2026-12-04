import {
  WHATSAPP_NUMBER,
  type CatalogFilterId,
  type MachineListing,
} from "../data/dellatorre.ts";

export interface QuickLeadValues {
  name: string;
  city: string;
  state: string;
  need: string;
}

export type QuickLeadErrors = Partial<Record<keyof QuickLeadValues, string>>;

export function createInitialQuickLead(): QuickLeadValues {
  return {
    name: "",
    city: "",
    state: "",
    need: "Quero consultar o estoque atualizado e cotar frete",
  };
}

export function validateQuickLead(values: QuickLeadValues): QuickLeadErrors {
  const errors: QuickLeadErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Informe seu nome.";
  }

  if (values.state.trim().length === 0) {
    errors.state = "Selecione a UF.";
  }

  if (values.city.trim().length < 2) {
    errors.city = "Informe sua cidade.";
  }

  if (values.need.trim().length < 5) {
    errors.need = "Descreva brevemente o equipamento ou rota de frete.";
  }

  return errors;
}

export function filterMachinesByCategory(
  machines: MachineListing[],
  filterId: CatalogFilterId
): MachineListing[] {
  if (filterId === "todas") {
    return machines;
  }
  return machines.filter((machine) => machine.categoryId === filterId);
}

export function buildMachineInterestWhatsAppUrl(
  machineName: string,
  price: string,
  phoneNumber: string = WHATSAPP_NUMBER
): string {
  const message = `Olá! Vi no site a ${machineName} (${price}) e tenho interesse. Ainda está disponível?`;
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

export function buildCategoryWhatsAppUrl(
  topic: string,
  phoneNumber: string = WHATSAPP_NUMBER
): string {
  const message = `Olá! Vim pelo site institucional da Dellatorre e gostaria de atendimento sobre: ${topic}.`;
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppUrl(
  values?: Partial<QuickLeadValues>,
  phoneNumber: string = WHATSAPP_NUMBER
): string {
  const baseUrl = `https://wa.me/${phoneNumber}`;
  if (!values || !values.name?.trim()) {
    return `${baseUrl}?text=${encodeURIComponent(
      "Olá! Vim pelo site oficial da Dellatorre e gostaria de consultar as máquinas disponíveis hoje no pátio."
    )}`;
  }

  const location = [values.city?.trim(), values.state?.trim()]
    .filter(Boolean)
    .join(" - ");

  const lines = [
    "Olá, equipe Dellatorre! Vim pelo site institucional.",
    `Nome: ${values.name.trim()}`,
    location ? `Cidade/UF: ${location}` : "",
    values.need?.trim() ? `Interesse: ${values.need.trim()}` : "",
  ].filter(Boolean);

  return `${baseUrl}?text=${encodeURIComponent(lines.join("\n"))}`;
}
