import { useState } from "react";
import { ImageOff, MessageCircle } from "lucide-react";
import {
  CATALOG_FILTER_OPTIONS,
  MACHINE_INVENTORY,
  type CatalogFilterId,
  type MachineListing,
} from "../data/dellatorre";
import {
  buildMachineInterestWhatsAppUrl,
  buildWhatsAppUrl,
  filterMachinesByCategory,
} from "../utils/contactForm";

interface CatalogSectionProps {
  activeCategory: CatalogFilterId;
  onSelectCategory: (categoryId: CatalogFilterId) => void;
}

function MachineCard({ machine }: { machine: MachineListing }) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  const safeIndex =
    activePhotoIndex < machine.photos.length ? activePhotoIndex : 0;
  const activePhoto = machine.photos[safeIndex];
  const isMainFailed = Boolean(failedSrcs[activePhoto]);
  const fullName = `${machine.name} ${machine.year}`;

  function markFailed(src: string) {
    setFailedSrcs((prev) => ({ ...prev, [src]: true }));
  }

  return (
    <article className="bg-white border border-[#E2E2DE] rounded-lg overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5">
      <div>
        {/* Foto principal 4:3 */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAEAE5]">
          {isMainFailed ? (
            <div className="w-full h-full flex flex-col items-center justify-center gap-2 px-6 text-center text-[#5A5A5A]">
              <ImageOff size={28} aria-hidden="true" />
              <span className="text-[13px] font-semibold">{fullName}</span>
            </div>
          ) : (
            <img
              src={activePhoto}
              alt={`${machine.categoryLabel} ${fullName}`}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => markFailed(activePhoto)}
              className="w-full h-full object-cover object-center block"
            />
          )}

          {machine.photos.length > 1 && (
            <div className="absolute bottom-2.5 right-2.5 bg-black/75 text-white text-[11px] font-semibold tabular-nums px-2 py-0.5 rounded pointer-events-none">
              {safeIndex + 1} / {machine.photos.length}
            </div>
          )}
        </div>

        {/* Miniaturas clicáveis */}
        {machine.photos.length > 1 && (
          <div className="px-3.5 py-2.5 bg-[#F8F8F6] border-b border-[#ECECE8]">
            <div
              className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
              role="group"
              aria-label={`Miniaturas de fotos de ${fullName}`}
            >
              {machine.photos.map((photo, index) => {
                const isSelected = index === safeIndex;
                return (
                  <button
                    key={photo}
                    type="button"
                    onClick={() => setActivePhotoIndex(index)}
                    aria-label={`Ver foto ${index + 1} de ${fullName}`}
                    aria-pressed={isSelected}
                    className={`w-14 h-11 shrink-0 rounded overflow-hidden border-2 cursor-pointer transition-opacity focus-visible:outline-2 focus-visible:outline-[#FFC20E] focus-visible:outline-offset-1 ${
                      isSelected
                        ? "border-[#0D0D0D] ring-1 ring-[#FFC20E] opacity-100"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={photo}
                      alt={`${fullName} — miniatura ${index + 1}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center block"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Conteúdo */}
        <div className="p-6 pb-0">
          <div className="text-[11px] font-bold tracking-[1.6px] text-[#8A6A00] uppercase">
            {machine.categoryLabel}
          </div>

          <h3 className="font-display-saira font-extrabold text-[22px] leading-[1.15] text-[#0D0D0D] mt-1.5 tabular-nums">
            {machine.name}{" "}
            <span className="text-[#5A5A5A] font-bold">{machine.year}</span>
          </h3>

          <div className="flex flex-wrap gap-1.5 mt-3">
            {machine.highlights.map((chip) => (
              <span
                key={chip}
                className="inline-block bg-[#F4F4F2] border border-[#E2E2DC] text-[#2A2A2A] text-[12px] font-medium px-2.5 py-1 rounded tabular-nums"
              >
                {chip}
              </span>
            ))}
          </div>

          <p className="text-[14px] leading-[1.6] text-[#4A4A4A] mt-3.5">
            {machine.description}
          </p>
        </div>
      </div>

      {/* Preço e CTA */}
      <div className="mx-6 pt-5 pb-6 mt-5 border-t border-[#ECECE8]">
        <div className="font-display-saira font-black text-[25px] leading-none text-[#0D0D0D] tabular-nums">
          {machine.price}
        </div>
        <a
          href={buildMachineInterestWhatsAppUrl(fullName, machine.price)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-bold text-[14px] px-4 py-3 rounded-md transition-colors whitespace-nowrap"
        >
          <MessageCircle size={16} aria-hidden="true" />
          <span>Tenho interesse</span>
        </a>
      </div>
    </article>
  );
}

export function CatalogSection({
  activeCategory,
  onSelectCategory,
}: CatalogSectionProps) {
  const filteredMachines = filterMachinesByCategory(
    MACHINE_INVENTORY,
    activeCategory
  );

  return (
    <section
      id="estoque"
      className="scroll-mt-24 bg-[#F4F4F2] text-[#0D0D0D] py-24 md:py-28 px-6"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="text-[11.5px] font-bold tracking-[3px] text-[#8A6A00] uppercase">
          Pronta entrega em Palmas - TO
        </div>
        <h2 className="font-display-saira font-black text-[32px] md:text-[42px] leading-[1.04] mt-3 uppercase text-[#0D0D0D]">
          Estoque Multimarcas
        </h2>
        <p className="text-[15.5px] leading-[1.6] text-[#4A4A4A] mt-3 max-w-[680px]">
          Pás carregadeiras, retroescavadeiras, tratores, escavadeiras e
          caminhões revisados e prontos para trabalhar. Aceitamos troca.
        </p>

        {/* Filtros por Categoria */}
        <div
          role="tablist"
          aria-label="Filtrar máquinas por categoria"
          className="flex flex-wrap gap-2.5 mt-8"
        >
          {CATALOG_FILTER_OPTIONS.map((category) => {
            const isSelected = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="estoque-grid"
                id={`tab-${category.id}`}
                onClick={() => onSelectCategory(category.id)}
                className={`px-4 py-2.5 rounded-md text-[13.5px] font-bold transition-colors cursor-pointer border whitespace-nowrap shrink-0 ${
                  isSelected
                    ? "bg-[#0D0D0D] text-[#FFC20E] border-[#0D0D0D]"
                    : "bg-white text-[#2A2A2A] border-[#D8D8D2] hover:border-[#0D0D0D]"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Grid Responsivo: 3 colunas desktop, 2 tablet, 1 celular */}
        <div
          id="estoque-grid"
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory}`}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8"
        >
          {filteredMachines.map((machine) => (
            <MachineCard key={machine.id} machine={machine} />
          ))}
        </div>

        {/* Rodapé da Seção */}
        <div className="mt-10 pt-6 border-t border-[#DEDED8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[13.5px] leading-[1.55] text-[#4A4A4A]">
            Valores e disponibilidade sujeitos a alteração. Fale com a nossa
            equipe pelo WhatsApp para fotos, vídeos e condições.
          </p>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#0D0D0D] hover:bg-[#222222] text-[#FFC20E] font-bold text-[13.5px] px-5 py-3 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle size={15} aria-hidden="true" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
