// Estilos de admisibilidad-dec.tsx en utilidades de Tailwind. Generado por scripts/migrar-a-tailwind.mjs a partir de las
// reglas CSS que tenía el componente; una cadena por clase, con el mismo nombre que tenía.
export const S = {
  admisPanel: "admisPanel rounded-[var(--radio-md)] bg-surface py-3 px-3.5 mt-3.5 [&[data-completo='true']]:[background:color-mix(in_srgb,_var(--success,_var(--success))_6%,_transparent)]",
  admisHead: "flex items-center gap-2 text-[13px] [&_svg]:text-accent [&_svg]:flex-none",
  admisCount: "py-0.5 px-[9px] inline-flex items-center gap-1 rounded-[var(--radio-pill)] font-[var(--peso-medio)] leading-[1.5] whitespace-nowrap [font-variant-numeric:tabular-nums] bg-brand-soft text-[12px]",
  admisGuardando: "ml-auto inline-flex items-center gap-1 text-[11px] text-muted",
  admisSoloLectura: "ml-auto inline-flex items-center gap-1 text-[11px] text-muted",
  admisVacio: "mt-2.5 mb-0 mx-0 text-[12px] text-muted",
  admisLista: "p-0 mt-2.5 mb-0 mx-0 list-none flex flex-col gap-2",
  admisItem: "admisItem pb-2 flex flex-wrap items-center gap-y-2 gap-x-3 last:pb-0",
  admisItemMarca: "flex items-start gap-2 flex-1 min-w-60 cursor-pointer text-[13px] leading-[1.4] [&_input]:mt-0.5 [&_input]:flex-none",
  admisItemTexto: "flex flex-col gap-[1px] [.admisItem[data-ok='true']_&]:text-ink",
  admisItemBase: "text-[11px] text-muted",
  admisItemNota: "py-[5px] px-2 flex-1 min-w-45 rounded-[7px] [background:var(--background,_var(--panel))]",
  admisItemNotaRO: "flex-1 min-w-45 text-[12px] text-muted italic",
  admisPie: "mt-2.5 mb-0 mx-0 text-[11px] text-muted",
} as const;
