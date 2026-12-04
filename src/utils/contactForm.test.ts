import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildCategoryWhatsAppUrl,
  buildWhatsAppUrl,
  createInitialQuickLead,
  validateQuickLead,
} from "./contactForm.ts";

describe("WhatsApp quick lead & category link utilities", () => {
  it("validates quick lead fields without requiring long bureaucratic inputs", () => {
    const emptyErrors = validateQuickLead(createInitialQuickLead());
    assert.ok(emptyErrors.name);
    assert.ok(emptyErrors.state);
    assert.ok(emptyErrors.city);
    assert.equal(emptyErrors.need, undefined);

    const validErrors = validateQuickLead({
      name: "Marcos Antônio",
      city: "Balsas",
      state: "MA",
      need: "Quero cotar frete de retorno e vídeo da Komatsu WA200.",
    });
    assert.deepEqual(validErrors, {});
  });

  it("builds prefilled category and machine inquiry WhatsApp URLs", () => {
    const categoryUrl = buildCategoryWhatsAppUrl(
      "Pá Carregadeira Komatsu WA200 (2021)"
    );
    assert.ok(categoryUrl.startsWith("https://wa.me/5563992362052?text="));
    const decoded = decodeURIComponent(categoryUrl.split("?text=")[1]);
    assert.match(decoded, /Komatsu WA200/);
  });

  it("builds default and custom quick-lead WhatsApp URLs", () => {
    const defaultUrl = buildWhatsAppUrl();
    assert.ok(defaultUrl.startsWith("https://wa.me/5563992362052?text="));
    assert.match(
      decodeURIComponent(defaultUrl.split("?text=")[1]),
      /máquinas disponíveis hoje/
    );

    const leadUrl = buildWhatsAppUrl({
      name: "Marcos Antônio",
      city: "Balsas",
      state: "MA",
      need: "Simular frete de retorno e consultar retroescavadeiras 4x4",
    });
    const decodedLead = decodeURIComponent(leadUrl.split("?text=")[1]);
    assert.match(decodedLead, /Marcos Antônio/);
    assert.match(decodedLead, /Balsas - MA/);
    assert.match(decodedLead, /retroescavadeiras 4x4/);
  });
});
