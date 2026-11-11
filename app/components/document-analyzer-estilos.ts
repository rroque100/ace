// Estilos de document-analyzer.tsx en utilidades de Tailwind. Generado por scripts/migrar-a-tailwind.mjs a partir de las
// reglas CSS que tenía el componente; una cadena por clase, con el mismo nombre que tenía.
export const S = {
  analysisWorkspace: "grid gap-4.5",
  analyzerForm_toolBody: "p-4.5 grid gap-4",
  analysisModeGrid: "grid grid-cols-2 gap-2.5 max-[760px]:grid-cols-[1fr] [&_button]:p-3 [&_button]:grid [&_button]:gap-[5px] [&_button]:min-h-[78px] [&_button]:rounded-[8px] [&_button]:text-left [&_strong]:text-ink [&_strong]:text-[14px] [&_span]:text-muted [&_span]:text-[12px] [&_span]:font-[750] [&_span]:leading-[1.35] [&_button[aria-pressed='true']]:shadow-[inset_3px_0_0_var(--brand)]",
  uploadField: "p-3.5 flex items-center gap-2.5 bg-surface text-muted cursor-pointer font-bold rounded-[16px] [background:linear-gradient(180deg,_color-mix(in_srgb,_var(--soft)_78%,_transparent),_color-mix(in_srgb,_var(--panel)_94%,_transparent)),_var(--panel)] [&_input]:hidden",
  inlineCheck: "flex items-start gap-[9px] text-muted text-[13px] font-extrabold leading-[1.4] [&_input]:mt-[1px] [&_input]:w-[18px] [&_input]:min-h-[18px] [&_input]:[accent-color:var(--brand)]",
  analysisReport: "p-4.5 grid gap-4 rounded-[14px] [background:color-mix(in_srgb,_var(--panel)_97%,_transparent)] shadow-[var(--shadow-soft)]",
  evidenceSummary: "p-3 grid gap-1.5 rounded-[8px] bg-brand-soft [&_small]:text-muted [&_small]:text-[12px] [&_small]:font-[var(--peso-medio)]",
  evidenceSummaryHeader: "flex flex-wrap items-center gap-2",
  sourceBadge: "py-1.5 px-[9px] w-fit text-[12px] rounded-full font-[780] [&.valid]:bg-success-soft [&.valid]:text-success [&.warning]:bg-accent-soft [&.warning]:text-warning",
  sourceBadge_valid: "valid py-1.5 px-[9px] w-fit text-[12px] rounded-full font-[780] [&.valid]:bg-success-soft [&.valid]:text-success [&.warning]:bg-accent-soft [&.warning]:text-warning",
  analysisSection: "pt-3.5 grid gap-2.5 rounded-[14px] [background:color-mix(in_srgb,_var(--panel)_97%,_transparent)] shadow-[var(--shadow-soft)] [&_h3]:m-0 [&_h3]:flex [&_h3]:items-center [&_h3]:gap-2 [&_h3]:text-brand-dark [&_h3]:text-[15px] [&_h3_svg]:text-brand",
  analysisList: "pl-4.5 m-0 grid gap-1.5 [&_li]:text-ink [&_li]:leading-[1.5]",
  clauseList: "grid gap-2",
  ok: "ok",
  missing: "missing",
  clauseItem: "py-2.5 px-3 flex items-start gap-2.5 rounded-[14px] [background:color-mix(in_srgb,_var(--panel)_97%,_transparent)] shadow-[var(--shadow-soft)] [&_strong]:block [&_strong]:text-ink [&_strong]:text-[13px] [&_span]:text-muted [&_span]:text-[13px] [&_span]:leading-[1.45] [&.ok]:bg-success-soft [&.ok]:text-success [&.missing]:bg-accent-soft [&.missing]:text-warning [&.ok_svg]:text-brand [&.missing_svg]:text-warning",
  analysisDisclaimer: "py-2.5 px-3 m-0 rounded-[8px] bg-brand-soft text-muted text-[12px] leading-[1.45]",
  analyzerHistory_toolPanel: "bg-panel mt-0 rounded-[14px] [background:color-mix(in_srgb,_var(--panel)_97%,_transparent)] shadow-[var(--shadow-soft)] overflow-hidden",
} as const;
