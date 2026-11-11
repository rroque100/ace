// Estilos de observaciones-necesidad.tsx en utilidades de Tailwind. Generado por scripts/migrar-a-tailwind.mjs a partir de las
// reglas CSS que tenía el componente; una cadena por clase, con el mismo nombre que tenía.
export const S = {
  obsItem: "py-2 px-2.5 flex gap-2 items-start rounded-[8px] bg-surface [&[data-resuelto='1']]:opacity-[0.72]",
  obsItemCuerpo: "flex flex-col gap-0.5 min-w-0 flex-1",
  obsCampo: "p-0 self-start inline-flex items-center gap-1 text-left hover:underline",
  obsComentario: "m-0 text-[12.5px] text-ink leading-[1.4] wrap-anywhere",
  obsMeta: "inline-flex items-center gap-1 text-[11px] text-muted",
  obsResolver: "[flex:0_0_auto] inline-flex items-center justify-center w-[26px] h-[26px] rounded-[7px]",
  obsPanel: "pt-2.5 flex flex-col gap-2",
  obsPanelHead: "flex items-center gap-2 flex-wrap text-[13px] text-ink",
  obsPendientesBadge: "py-[1px] px-2 text-[11px] font-bold rounded-full text-[color:var(--tono-atencion-ink)] [background:var(--tono-atencion-bg)] [&[data-ok='1']]:text-[color:var(--tono-exito-ink)] [&[data-ok='1']]:[background:var(--tono-exito-bg)]",
  obsAgregarBtn: "py-[3px] px-2.5 ml-auto inline-flex items-center gap-[5px] rounded-full",
  obsComposer: "p-2 grid gap-1.5 rounded-[8px] bg-surface [&_select]:py-1.5 [&_select]:px-2 [&_select]:w-full [&_select]:[box-sizing:border-box] [&_select]:rounded-[6px] [&_select]:bg-panel [&_select]:resize-y [&_textarea]:py-1.5 [&_textarea]:px-2 [&_textarea]:w-full [&_textarea]:[box-sizing:border-box] [&_textarea]:rounded-[6px] [&_textarea]:bg-panel [&_textarea]:resize-y",
  obsComposerActions: "flex gap-1.5",
  obsLista: "p-0 m-0 list-none flex flex-col gap-1.5 mt-1.5",
  obsResueltas: "[&_summary]:py-0.5 [&_summary]:px-0 [&_summary]:text-[12px] [&_summary]:text-muted [&_summary]:cursor-pointer",
} as const;
