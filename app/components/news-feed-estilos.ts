// Estilos de news-feed.tsx en utilidades de Tailwind. Generado por scripts/migrar-a-tailwind.mjs a partir de las
// reglas CSS que tenía el componente; una cadena por clase, con el mismo nombre que tenía.
export const S = {
  newsGrid: "grid grid-cols-[minmax(0,_1fr)_minmax(0,_320px)] gap-4 max-[980px]:grid-cols-[1fr]",
  relevant: "relevant",
  feedItem: "p-3.5 grid gap-[7px] bg-panel rounded-[14px] [background:color-mix(in_srgb,_var(--panel)_97%,_transparent)] shadow-[var(--shadow-soft)] [&_strong]:text-ink [&_strong]:text-[14px] [&_strong]:leading-[1.35] [&_p]:m-0 [&_p]:text-muted [&_p]:text-[13px] [&_p]:leading-[1.5] [&.relevant]:bg-brand-soft hover:shadow-[var(--shadow)]",
  feedItemHeader: "flex items-center justify-between gap-2",
  feedType: "py-1 px-[9px] rounded-full bg-brand-soft text-brand-dark text-[11px] font-extrabold",
  feedRelevant: "inline-flex items-center gap-1 text-accent text-[12px] font-extrabold",
  followList: "mt-3 flex flex-wrap gap-1.5",
  articleIndexEmpty: "text-muted text-[13px]",
  followChip: "py-[5px] pl-2.5 pr-1.5 inline-flex items-center gap-1.5 rounded-full bg-brand-soft text-brand-dark text-[12px] font-bold [&_button]:inline-flex",
} as const;
