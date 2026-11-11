// Estilos de confirm-dialog.tsx en utilidades de Tailwind. Generado por scripts/migrar-a-tailwind.mjs a partir de las
// reglas CSS que tenía el componente; una cadena por clase, con el mismo nombre que tenía.
export const S = {
  confirmOverlay: "fixed inset-0 z-[1100] [background:color-mix(in_srgb,_var(--ink)_55%,_transparent)]",
  confirmDialog: "confirmDialog fixed top-[50%] left-[50%] [transform:translate(-50%,_-50%)] z-[1101] w-[calc(100%_-_32px)] max-w-[440px] overflow-hidden rounded-[var(--radio-lg)] bg-panel shadow-[0_20px_50px_rgba(0,_0,_0,_0.25)]",
  confirmDialogHead: "py-4 px-5 flex items-start gap-3 [&>svg]:mt-0.5 [&>svg]:flex-none [.confirmDialog[data-tono='danger']_&]:[background:color-mix(in_srgb,_var(--danger,_var(--danger))_12%,_transparent)] [.confirmDialog[data-tono='danger']_&]:text-[color:color-mix(in_srgb,_var(--danger,_var(--danger))_85%,_var(--ink))] [.confirmDialog[data-tono='warning']_&]:[background:color-mix(in_srgb,_var(--accent)_14%,_transparent)] [.confirmDialog[data-tono='warning']_&]:text-[color:color-mix(in_srgb,_var(--accent)_88%,_var(--ink))] [.confirmDialog[data-tono='info']_&]:bg-brand-soft [.confirmDialog[data-tono='info']_&]:text-brand-dark",
  confirmDialogTitulo: "m-0 text-[15px] font-[var(--peso-fuerte)]",
  confirmDialogMensaje: "mt-1.5 mb-0 mx-0 text-[13px] leading-[1.5]",
  confirmDialogPie: "py-3 px-5 flex justify-end gap-2",
  confirmDialogAccion: "py-2 px-4 rounded-[var(--radio-sm)] min-h-10",
} as const;
