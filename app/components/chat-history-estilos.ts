// Estilos de chat-history.tsx en utilidades de Tailwind. Generado por scripts/migrar-a-tailwind.mjs a partir de las
// reglas CSS que tenía el componente; una cadena por clase, con el mismo nombre que tenía.
export const S = {
  historyStats: "py-4 px-4.5 grid grid-cols-[repeat(2,_minmax(0,_1fr))_auto] gap-2.5 [&_span]:text-muted [&_span]:text-[12px] [&_span]:font-[var(--peso-medio)] [&_div]:p-3 [&_strong]:mt-1 [&_strong]:block [&_strong]:text-ink [&_strong]:text-[22px] [&_div]:rounded-[12px] [&_div]:bg-panel",
  historyFilters: "grid gap-2.5 pt-0 pb-4 px-4.5 grid-cols-[minmax(0,_1fr)_minmax(180px,_240px)] max-[980px]:grid-cols-[1fr] [&_label]:grid [&_label]:gap-1.5 [&_span]:text-muted [&_span]:text-[12px] [&_span]:font-[780]",
  historyItem: "p-[13px] grid gap-2.5 rounded-[14px] [background:color-mix(in_srgb,_var(--panel)_97%,_transparent)] shadow-[var(--shadow-soft)] [&_span]:text-muted [&_span]:text-[12px] [&_span]:font-[var(--peso-medio)] [&_strong]:block [&_strong]:text-ink [&_strong]:leading-[1.35] [&_p]:m-0 [&_p]:overflow-hidden [&_p]:text-muted [&_p]:[display:-webkit-box] [&_p]:text-[13px] [&_p]:leading-[1.45] [&_p]:[-webkit-box-orient:vertical] [&_p]:[-webkit-line-clamp:3] [&_details]:pt-2 [&_summary]:inline-flex [&_summary]:items-center [&_summary]:gap-[7px] [&_summary]:text-brand [&_summary]:cursor-pointer [&_summary]:text-[13px] [&_summary]:font-extrabold hover:shadow-[var(--shadow)]",
  historyItemHeader: "flex items-start justify-between gap-3 [&_div]:min-w-0",
  historyAnswer: "pt-[9px]",
  historyNote: "p-2.5 grid grid-cols-[auto_minmax(0,_1fr)] gap-2 rounded-[8px] bg-warning-soft text-warning [&_svg]:mt-0.5 [&_p]:whitespace-pre-wrap",
  historyMessages: "mt-2.5 grid gap-2 [&_div]:p-2.5 [&_div]:rounded-[8px] [&_div]:bg-surface",
} as const;
