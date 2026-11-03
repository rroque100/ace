// Estilos de barra-filtros.tsx en utilidades de Tailwind. Generado por scripts/migrar-a-tailwind.mjs a partir de las
// reglas CSS que tenía el componente; una cadena por clase, con el mismo nombre que tenía.
export const S = {
  filtrosZona: "grid gap-2",
  filtrosBarra: "block",
  filtrosBuscador: "relative flex items-center [&_svg]:absolute [&_svg]:left-2.5 [&_svg]:text-muted [&_svg]:pointer-events-none [&_input]:py-[7px] [&_input]:pl-8 [&_input]:pr-2.5 [&_input]:w-full [&_input]:rounded-[8px] [&_input]:bg-surface [&_input:focus-visible]:[outline:2px_solid_color-mix(in_srgb,_var(--brand)_60%,_transparent)] [&_input:focus-visible]:outline-offset-[1px]",
  filtrosBuscadorLimpiar: "p-[3px] absolute right-1.5 inline-flex rounded-full",
  filtrosSelects: "mt-2 grid grid-cols-3 gap-2 max-[760px]:grid-cols-2 max-[460px]:grid-cols-[1fr]",
  filtroSelect: "py-[7px] px-2.5 w-full rounded-[8px] bg-surface focus-visible:[outline:2px_solid_color-mix(in_srgb,_var(--brand)_60%,_transparent)] focus-visible:outline-offset-[1px] [&[data-activo='true']]:[background:color-mix(in_srgb,_var(--brand)_8%,_var(--surface))]",
  filtrosChips: "flex flex-wrap items-center gap-1.5",
  filtrosChipsTitulo: "text-muted text-[12px] font-[var(--peso-medio)]",
  filtroChip: "py-[3px] px-[9px] inline-flex items-center gap-[5px] max-w-full rounded-full",
  filtroChipEtiqueta: "text-muted",
  filtroChipLimpiar: "py-0.5 px-1 underline",
  filtrosResultados: "m-0 text-[12px] text-muted",
} as const;
