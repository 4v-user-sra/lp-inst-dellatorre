import { Check, MessageCircle, Warehouse } from "lucide-react";
import {
  CATALOG_CATEGORIES,
  type CatalogCategoryId,
} from "../data/dellatorre";
import { buildCategoryWhatsAppUrl } from "../utils/contactForm";

interface CatalogSectionProps {
  activeCategory: CatalogCategoryId;
  onSelectCategory: (categoryId: CatalogCategoryId) => void;
}

export function CatalogSection({
  activeCategory,
  onSelectCategory,
}: CatalogSectionProps) {
  const currentCategory =
    CATALOG_CATEGORIES.find((cat) => cat.id === activeCategory) ??
    CATALOG_CATEGORIES[0];

  const totalCards = currentCategory.items.length + 1;
  const gridColumnsClass =
    totalCards >= 4
      ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-4"
      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <section
      id="estoque"
      className="bg-[#F4F4F2] text-[#0D0D0D] py-24 md:py-28 px-6"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="text-[11.5px] font-bold tracking-[3px] text-[#8A6A00] uppercase">
          ESTOQUE MULTIMARCAS
        </div>
        <h2 className="font-display-saira font-black text-[32px] md:text-[42px] leading-[1.04] mt-3 uppercase text-[#0D0D0D]">
          Escolha por categoria
        </h2>
        <p className="text-[15.5px] leading-[1.6] text-[#4A4A4A] mt-3 max-w-[640px]">
          Giro semanal em Palmas/TO. Confira destaques ou peça a lista completa
          do dia no WhatsApp.
        </p>

        {/* Abas de Categoria */}
        <div
          role="tablist"
          aria-label="Categorias de máquinas e veículos"
          className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 mt-9"
        >
          {CATALOG_CATEGORIES.map((category) => {
            const isSelected = category.id === currentCategory.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${category.id}`}
                id={`tab-${category.id}`}
                onClick={() => onSelectCategory(category.id)}
                className={`px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-md text-[13px] sm:text-[13.5px] font-bold transition-colors cursor-pointer border text-center ${
                  isSelected
                    ? "bg-[#0D0D0D] text-[#FFC20E] border-[#0D0D0D]"
                    : "bg-white text-[#2A2A2A] border-[#D8D8D2] hover:border-[#0D0D0D]"
                }`}
              >
                <span className="sm:hidden">{category.shortLabel}</span>
                <span className="hidden sm:inline">{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Painel Ativo */}
        <div
          role="tabpanel"
          id={`panel-${currentCategory.id}`}
          aria-labelledby={`tab-${currentCategory.id}`}
          className="mt-9"
        >
          <p className="text-[14.5px] font-medium text-[#4A4A4A] border-l-4 border-[#FFC20E] pl-4 mb-7">
            {currentCategory.description}
          </p>

          <div className={`grid ${gridColumnsClass} gap-5`}>
            {currentCategory.items.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-[#E2E2DE] border-t-4 border-t-[#FFC20E] rounded-lg p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="text-[11px] font-bold tracking-[1.8px] text-[#8A6A00] uppercase">
                    {item.badge}
                  </div>
                  <h3 className="font-display-saira font-extrabold text-[22px] leading-[1.12] uppercase text-[#0D0D0D] mt-2">
                    {item.title}
                  </h3>
                  <div className="text-[13px] font-semibold text-[#5A5A5A] mt-2 pb-3.5 border-b border-[#ECECE8]">
                    {item.meta}
                  </div>

                  <ul className="mt-4 space-y-2.5 text-[13.5px] leading-[1.45] text-[#3A3A3A]">
                    {item.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2">
                        <Check
                          size={15}
                          strokeWidth={2.5}
                          className="text-[#8A6A00] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-[#ECECE8]">
                  <div className="font-display-saira font-black text-[23px] text-[#0D0D0D]">
                    {item.price}
                  </div>
                  <a
                    href={buildCategoryWhatsAppUrl(item.whatsappTopic)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-[13.5px] px-4 py-3 rounded-md transition-colors"
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    <span>{item.whatsappLabel}</span>
                  </a>
                </div>
              </article>
            ))}

            {/* Card Curinga Fixo */}
            <aside className="bg-[#161616] text-white border-2 border-dashed border-[#FFC20E] rounded-lg p-7 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-md bg-[#FFC20E]/15 text-[#FFC20E] flex items-center justify-center">
                  <Warehouse size={19} aria-hidden="true" />
                </div>
                <h3 className="font-display-saira font-extrabold text-[21px] leading-[1.15] uppercase text-white mt-4">
                  {currentCategory.wildcardTitle}
                </h3>
                <p className="text-[13.5px] leading-[1.6] text-[#BDBDBD] mt-3">
                  {currentCategory.wildcardDescription}
                </p>
              </div>

              <a
                href={buildCategoryWhatsAppUrl(currentCategory.wildcardTopic)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 w-full inline-flex items-center justify-center gap-2 bg-[#FFC20E] hover:bg-[#FFD54F] text-[#0D0D0D] font-bold text-[13.5px] px-4 py-3.5 rounded-md transition-colors"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>{currentCategory.wildcardCta}</span>
              </a>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
