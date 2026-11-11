// Estilos de necesidad-copiloto.tsx en utilidades de Tailwind. Generado por scripts/migrar-a-tailwind.mjs a partir de las
// reglas CSS que tenía el componente; una cadena por clase, con el mismo nombre que tenía.
export const S = {
  copilotoMsgTexto: "py-2 px-[11px] text-[12.5px] leading-[1.5] whitespace-pre-wrap [word-break:break-word] rounded-[10px] [.copilotoMsg.user_&]:max-w-[90%] [background:var(--surface-2,_var(--panel))] text-ink [[data-theme='dark']_&]:[background:color-mix(in_srgb,_var(--panel)_5%,_transparent)]",
  copilotoAcciones: "flex flex-col gap-1.5",
  copilotoRedactar: "flex gap-1.5 [&_select]:py-[5px] [&_select]:px-[7px] [&_select]:flex-1 [&_select]:min-w-0 [&_select]:rounded-[7px] [&_select]:bg-surface",
  copilotoMsg: "copilotoMsg flex flex-col gap-1 max-w-full [&.user]:items-end",
  copilotoDegradada: "py-[7px] px-[9px] mt-1.5 mb-0 mx-0 flex items-start gap-1.5 rounded-[8px] [background:var(--warning-soft,_color-mix(in_srgb,_var(--warning)_12%,_transparent))] text-ink text-[11.5px] leading-[1.45] [&_svg]:mt-0.5 [&_svg]:shrink-0 [&_svg]:text-warning",
  copilotoFuentes: "pl-1 flex flex-wrap items-center gap-[5px]",
  copilotoFuentesLabel: "text-[10.5px] font-semibold text-muted uppercase tracking-[0.03em]",
  copilotoFuente: "py-0.5 px-2 inline-flex items-center gap-1 rounded-full text-[11px] font-semibold [background:color-mix(in_srgb,_var(--brand,_var(--brand))_12%,_transparent)] text-[color:var(--brand-ink,_var(--brand))] cursor-default [&_em]:not-italic [&_em]:font-medium [&_em]:text-[9.5px] [&_em]:uppercase [&_em]:opacity-70",
  copilotoMsgAcc: "copilotoMsgAcc pl-1 flex gap-2.5",
  assistant_copilotoMsg: "assistant copilotoMsg flex flex-col gap-1 max-w-full [&.message]:justify-self-start [&.message]:bg-brand-soft [&.message]:text-brand-dark [&.user]:items-end [&.message.empty]:flex [&.message.empty]:items-center [&.message.empty]:gap-2.5 [&.message.empty]:max-w-[620px] [&.message.empty]:bg-brand-soft [&.message.empty]:text-muted",
  copilotoMsgTexto_copilotoPensando: "py-2 px-[11px] text-[12.5px] leading-[1.5] whitespace-pre-wrap [word-break:break-word] rounded-[10px] inline-flex items-center gap-[7px] [.copilotoMsg.user_&]:max-w-[90%] [background:var(--surface-2,_var(--panel))] text-ink [[data-theme='dark']_&]:[background:color-mix(in_srgb,_var(--panel)_5%,_transparent)]",
  copilotoError: "m-0 text-[12px] text-danger",
  copilotoInput: "flex gap-1.5 [&_input]:py-2 [&_input]:px-[11px] [&_input]:flex-1 [&_input]:min-w-0 [&_input]:rounded-[8px] [&_input]:bg-surface",
} as const;
