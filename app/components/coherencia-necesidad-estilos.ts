// Estilos de coherencia-necesidad.tsx en utilidades de Tailwind. Generado por scripts/migrar-a-tailwind.mjs a partir de las
// reglas CSS que tenía el componente; una cadena por clase, con el mismo nombre que tenía.
export const S = {
  cohNec: "rounded-[var(--radio-md)] bg-surface py-3 px-3.5 mt-3",
  cohNecHead: "flex items-center gap-2 text-[13px] [&_svg]:text-accent [&_svg]:flex-none",
  cohNecPill: "py-0.5 px-[9px] inline-flex items-center gap-1 rounded-[var(--radio-pill)] text-[11px] font-[var(--peso-medio)] leading-[1.5] whitespace-nowrap ml-auto [background:color-mix(in_srgb,_var(--warning,_var(--warning))_15%,_transparent)] text-[color:color-mix(in_srgb,_var(--warning,_var(--warning))_80%,_var(--ink))] [&[data-stop='true']]:[background:color-mix(in_srgb,_var(--danger,_var(--danger))_15%,_transparent)] [&[data-stop='true']]:text-[color:color-mix(in_srgb,_var(--danger,_var(--danger))_85%,_var(--ink))]",
  cohNecPill_cohNecPillOk: "py-0.5 px-[9px] inline-flex items-center gap-1 rounded-[var(--radio-pill)] text-[11px] font-[var(--peso-medio)] leading-[1.5] whitespace-nowrap ml-auto [background:color-mix(in_srgb,_var(--success,_var(--success))_14%,_transparent)] text-[color:color-mix(in_srgb,_var(--success,_var(--success))_80%,_var(--ink))] [&[data-stop='true']]:[background:color-mix(in_srgb,_var(--danger,_var(--danger))_15%,_transparent)] [&[data-stop='true']]:text-[color:color-mix(in_srgb,_var(--danger,_var(--danger))_85%,_var(--ink))]",
  cohNecGrid: "mt-2.5 grid grid-cols-[repeat(auto-fill,_minmax(240px,_1fr))] gap-2.5",
  "cohNecCard_cohNecCard-stop": "cohNecCard-stop py-2.5 px-[11px] rounded-[8px] [background:color-mix(in_srgb,_var(--danger,_var(--danger))_7%,_transparent)]",
  cohNecCard: "py-2.5 px-[11px] [background:color-mix(in_srgb,_var(--warning,_var(--warning))_7%,_transparent)] rounded-[8px]",
  cohNecLabel: "m-0 flex items-center gap-[5px] text-[11px] text-muted [&_svg]:flex-none [&_svg]:text-warning [.cohNecCard-stop_&]:[&_svg]:text-danger",
  cohNecValor: "mt-1 mb-0 mx-0 text-[14px] font-semibold text-ink [font-variant-numeric:tabular-nums]",
  cohNecNota: "mt-[5px] mb-0 mx-0 text-[12px] leading-[1.45] text-ink",
  cohNecIr: "py-[3px] px-2.5 mt-2 rounded-[7px]",
} as const;
