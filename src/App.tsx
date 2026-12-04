/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { SiteHeader } from "./components/SiteHeader";
import { HeroSection } from "./components/HeroSection";
import { CatalogSection } from "./components/CatalogSection";
import { DifferentialsAndSteps } from "./components/DifferentialsAndSteps";
import { LogisticsAndAbout } from "./components/LogisticsAndAbout";
import { ConditionsAndFaq } from "./components/ConditionsAndFaq";
import { LocationSections } from "./components/LocationSections";
import { ContactSection } from "./components/ContactSection";
import { SiteFooter } from "./components/SiteFooter";
import type { CatalogFilterId } from "./data/dellatorre";
import {
  createInitialQuickLead,
  type QuickLeadValues,
} from "./utils/contactForm";

export default function App() {
  const [activeCategory, setActiveCategory] =
    useState<CatalogFilterId>("todas");
  const [quickLead, setQuickLead] = useState<QuickLeadValues>(() =>
    createInitialQuickLead()
  );

  function handleSimulateFreight() {
    setQuickLead((prev) => ({
      ...prev,
      need: "Quero simular o frete de retorno de prancha até a minha cidade.",
    }));
  }

  function handleSelectConsignment() {
    setQuickLead((prev) => ({
      ...prev,
      need: "Quero avaliar meu equipamento para venda ou consignação no pátio em Palmas.",
    }));
  }

  function handleResetQuickLead() {
    setQuickLead(createInitialQuickLead());
  }

  return (
    <div className="min-h-screen w-full bg-[#0D0D0D] text-white selection:bg-[#FFC20E] selection:text-[#0D0D0D]">
      <SiteHeader />
      <main>
        <HeroSection />
        <CatalogSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        <DifferentialsAndSteps />
        <LogisticsAndAbout onSimulateFreight={handleSimulateFreight} />
        <ConditionsAndFaq onSelectConsignment={handleSelectConsignment} />
        <LocationSections />
        <ContactSection
          values={quickLead}
          onChange={setQuickLead}
          onReset={handleResetQuickLead}
        />
      </main>
      <SiteFooter onSelectCategoryFromFooter={setActiveCategory} />
    </div>
  );
}
