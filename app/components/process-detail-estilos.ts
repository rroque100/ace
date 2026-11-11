// Estilos de process-detail.tsx en utilidades de Tailwind. Generado por scripts/migrar-a-tailwind.mjs a partir de las
// reglas CSS que tenía el componente; una cadena por clase, con el mismo nombre que tenía.
export const S = {
  fichaRow: "fichaRow py-2 px-1 grid grid-cols-[minmax(140px,_22%)_1fr] gap-2.5 max-[880px]:grid-cols-[1fr] max-[880px]:gap-0.5",
  fichaLabel: "text-muted text-[12px] font-[var(--peso-medio)]",
  fichaOrigen: "py-0 px-[5px] ml-1.5 inline-block rounded-[4px] [background:color-mix(in_srgb,_var(--brand)_9%,_var(--surface))] text-[9.5px] font-bold tracking-[0.02em] text-brand [vertical-align:1px]",
  fichaValue: "text-[13px] text-ink leading-[1.45] whitespace-pre-wrap wrap-anywhere [.fichaRow[data-vacio='true']_&]:text-muted",
  processStatus: "py-[3px] px-[9px] inline-flex items-center text-[11px] bg-brand-soft text-brand rounded-full font-[780] [&.status-otorgado]:bg-success-soft [&.status-otorgado]:text-success [&.status-desierto]:bg-danger-soft [&.status-desierto]:text-danger [&.status-en_evaluacion]:bg-warning-soft [&.status-en_evaluacion]:text-warning [&.status-en_ejecucion]:bg-info-soft [&.status-en_ejecucion]:text-muted",
  fichaGrid: "grid gap-0.5",
  timeline: "p-0 m-0 list-none grid gap-3 [&_li]:pl-1 [&_li]:flex [&_li]:gap-[9px] [&_li]:items-start [&_li]:relative [&_li]:rounded-[13px] [&_li_svg]:mt-0.5 [&_li_svg]:text-brand [&_li_div]:grid [&_li_div]:gap-[1px] [&_li_span]:text-[12.5px] [&_li_span]:text-ink [&_li_small]:text-[11px] [&_li_small]:text-muted [&_li[data-tipo='paso']>svg]:text-success [&_li[data-tipo='documento']>svg]:text-brand [&_li[data-tipo='analisis']>svg]:text-accent [&_li[data-tipo='creacion']>svg]:text-muted [&_li[data-tipo='estado']>svg]:text-muted",
  processPanel_processSoon: "p-3.5 grid gap-3 [align-content:start] bg-surface rounded-[14px] [background:color-mix(in_srgb,_var(--panel)_97%,_transparent)] shadow-[var(--shadow-soft)] overflow-hidden",
} as const;
