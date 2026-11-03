// Estilos de historial-necesidad.tsx en utilidades de Tailwind. Generado por scripts/migrar-a-tailwind.mjs a partir de las
// reglas CSS que tenía el componente; una cadena por clase, con el mismo nombre que tenía.
export const S = {
  histNec: "pt-2.5",
  histNecToggle: "p-0 inline-flex items-center gap-1.5",
  histNecUltimo: "font-normal text-muted",
  histNecLista: "py-0 pl-1 pr-0 mt-2.5 mb-0 mx-0 list-none flex flex-col gap-3",
  histNecItem: "histNecItem pl-1.5 relative flex gap-2.5 before:[content:\"\"] before:absolute before:left-[9px] before:top-3.5 before:-bottom-3.5 before:w-[1px] before:bg-line [&:last-child::before]:hidden",
  histNecPunto: "mt-[3px] [flex:0_0_auto] w-[9px] h-[9px] rounded-full [background:var(--tono-neutral-ink)] shadow-[0_0_0_2px_var(--surface)] z-[1] [.histNecItem[data-tono='progreso']_&]:[background:var(--tono-progreso-ink)] [.histNecItem[data-tono='atencion']_&]:[background:var(--tono-atencion-ink)] [.histNecItem[data-tono='exito']_&]:[background:var(--tono-exito-ink)] [.histNecItem[data-tono='terminal']_&]:[background:var(--tono-terminal-ink)]",
  histNecCuerpo: "flex flex-col gap-[1px] min-w-0",
  histNecEtiqueta: "text-[12.5px] font-semibold text-ink",
  histNecMeta: "inline-flex items-center gap-1 text-[11px] text-muted",
  histNecSustento: "py-[5px] px-2 mt-[3px] mb-0 mx-0 text-[11.5px] text-ink bg-brand-soft rounded-[6px] leading-[1.4]",
} as const;
