// Estilos de flujo-stepper.tsx en utilidades de Tailwind. Generado por scripts/migrar-a-tailwind.mjs a partir de las
// reglas CSS que tenía el componente; una cadena por clase, con el mismo nombre que tenía.
export const S = {
  flujoStepper: "p-0 mt-1 mb-2 mx-0 flex list-none [&[data-anulada]]:opacity-45 [&[data-anulada]]:[filter:grayscale(1)]",
  flujoPasos: "p-0 m-0 flex list-none max-[640px]:flex-wrap max-[640px]:gap-y-2.5 max-[640px]:gap-x-0",
  flujoPaso: "flujoPaso py-0 px-0.5 flex-1 min-w-23 relative flex flex-col items-center text-center gap-1.5 max-[640px]:basis-[33%]",
  flujoLinea: "absolute top-[11px] left-[50%] w-full h-[2px] bg-line z-0 max-[640px]:hidden [&[data-previo='done']]:bg-success [&[data-previo='current']]:[background:linear-gradient(90deg,_var(--success,_var(--success)),_var(--accent,_var(--accent)))]",
  flujoNodo: "z-[1] w-6 h-6 rounded-full flex items-center justify-center bg-surface text-muted [.flujoPaso[data-estado='done']_&]:bg-success [.flujoPaso[data-estado='done']_&]:text-on-brand [.flujoPaso[data-estado='current']_&]:text-accent [.flujoPaso[data-estado='current']_&]:shadow-[0_0_0_3px_color-mix(in_srgb,_var(--accent,_var(--accent))_20%,_transparent)]",
  flujoPasoTexto: "flex flex-col gap-[1px]",
  flujoPasoLabel: "text-[11.5px] leading-[1.25] text-muted [.flujoPaso[data-estado='done']_&]:text-ink [.flujoPaso[data-estado='done']_&]:font-semibold [.flujoPaso[data-estado='current']_&]:text-ink [.flujoPaso[data-estado='current']_&]:font-semibold",
  flujoPasoFecha: "text-[10.5px] text-muted [font-variant-numeric:tabular-nums]",
  "flujoRama_flujoRama-anulada": "py-1.5 px-2.5 mt-2 mb-0 mx-0 flex items-center gap-1.5 text-[12px] rounded-[8px] text-ink [background:color-mix(in_srgb,_var(--danger,_var(--danger))_12%,_transparent)] [&_svg]:flex-none [&_svg]:text-danger",
  flujoRama: "py-1.5 px-2.5 mt-2 mb-0 mx-0 flex items-center gap-1.5 text-[12px] rounded-[8px] [background:color-mix(in_srgb,_var(--warning,_var(--warning))_12%,_transparent)] text-ink [&_svg]:flex-none [&_svg]:text-warning",
} as const;
