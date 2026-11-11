// Estilos de eval-dashboard.tsx en utilidades de Tailwind. Generado por scripts/migrar-a-tailwind.mjs a partir de las
// reglas CSS que tenía el componente; una cadena por clase, con el mismo nombre que tenía.
export const S = {
  evalResultHead: "flex items-start justify-between gap-2.5 [&_strong]:text-ink [&_strong]:text-[14px] [&_strong]:leading-[1.35]",
  evalScore: "whitespace-nowrap text-[14px] font-extrabold",
  compactTextarea_noteTextarea: "p-3 resize-y rounded-[8px] min-h-[74px]",
  evalQuestionList: "mt-3 grid gap-2",
  evalQuestion: "[transition:transform_0.15s_ease,_border-color_0.15s_ease,_box-shadow_0.15s_ease] py-2.5 px-3 flex items-start justify-between gap-2.5 rounded-[10px] bg-panel [&_strong]:text-ink [&_strong]:text-[13px] [&_strong]:leading-[1.35] hover:shadow-[var(--shadow)] hover:[transform:translateY(-1px)]",
  evalHistory: "grid gap-1.5",
  evalHistoryRow: "py-[9px] px-0.5 grid grid-cols-[minmax(0,_1.4fr)_repeat(3,_minmax(0,_1fr))] gap-2.5 items-center text-muted text-[12px] font-bold rounded-[13px] [&_span:first-child]:text-ink",
  scoreGood: "bg-success-soft text-success",
  scoreBad: "bg-danger-soft text-danger",
} as const;
