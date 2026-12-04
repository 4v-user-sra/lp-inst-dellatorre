import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { MACHINE_INVENTORY } from "../data/dellatorre.ts";
import {
  buildCategoryWhatsAppUrl,
  buildMachineInterestWhatsAppUrl,
  buildWhatsAppUrl,
  createInitialQuickLead,
  filterMachinesByCategory,
  validateQuickLead,
} from "./contactForm.ts";

describe("WhatsApp quick lead, inventory filtering & inquiry link utilities", () => {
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

  it("builds exact machine interest WhatsApp URLs with machine name and price", () => {
    const url = buildMachineInterestWhatsAppUrl(
      "Komatsu WA200 2021",
      "R$ 479.990"
    );
    assert.ok(url.startsWith("https://wa.me/5563992362052?text="));
    const decoded = decodeURIComponent(url.split("?text=")[1]);
    assert.equal(
      decoded,
      "Olá! Vi no site a Komatsu WA200 2021 (R$ 479.990) e tenho interesse. Ainda está disponível?"
    );
  });

  it("filters the 10-machine inventory accurately by category", () => {
    assert.equal(MACHINE_INVENTORY.length, 10);
    assert.equal(filterMachinesByCategory(MACHINE_INVENTORY, "todas").length, 10);
    assert.equal(
      filterMachinesByCategory(MACHINE_INVENTORY, "pas-carregadeiras").length,
      3
    );
    assert.equal(
      filterMachinesByCategory(MACHINE_INVENTORY, "retroescavadeiras").length,
      3
    );
    assert.equal(
      filterMachinesByCategory(MACHINE_INVENTORY, "tratores-agricolas").length,
      2
    );
    assert.equal(
      filterMachinesByCategory(MACHINE_INVENTORY, "escavadeiras").length,
      1
    );
    assert.equal(
      filterMachinesByCategory(MACHINE_INVENTORY, "caminhoes").length,
      1
    );

    for (const machine of MACHINE_INVENTORY) {
      assert.ok(machine.photos.length >= 4);
      assert.ok(machine.highlights.length >= 2);
    }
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
