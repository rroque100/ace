// Estilos de pdf-cite-viewer.tsx en utilidades de Tailwind. Generado por scripts/migrar-a-tailwind.mjs a partir de las
// reglas CSS que tenía el componente; una cadena por clase, con el mismo nombre que tenía.
export const S = {
  searchPdfPanel: "searchPdfPanel",
  pdfViewerContent: "pdfViewerContent p-3.5 fixed top-[50%] left-[50%] z-40 grid grid-rows-[auto_1fr] gap-2.5 w-[min(900px,_calc(100vw_-_24px))] h-[min(86vh,_900px)] bg-panel [transform:translate(-50%,_-50%)] rounded-[16px] shadow-[0_24px_70px_rgba(23,_32,_51,_0.18)] [&.searchPdfPanel]:fixed [&.searchPdfPanel]:top-0 [&.searchPdfPanel]:right-0 [&.searchPdfPanel]:left-auto [&.searchPdfPanel]:bottom-0 [&.searchPdfPanel]:[transform:none] [&.searchPdfPanel]:w-[min(58vw,900px)] [&.searchPdfPanel]:max-w-none [&.searchPdfPanel]:h-[100dvh] [&.searchPdfPanel]:max-h-[100dvh] [&.searchPdfPanel]:rounded-none [&.searchPdfPanel]:shadow-[-12px_0_40px_var(--accent)] max-[720px]:[&.searchPdfPanel]:w-screen [[data-theme='dark']_&]:bg-panel! [[data-theme='dark']_&]:text-ink! [[data-theme='dark']_&]:border-line!",
  pdfViewerControls: "pdfViewerControls flex items-center gap-2 text-muted text-[13px] font-bold [.pdfViewerContent.searchPdfPanel_&]:flex-wrap",
  pdfViewerStage: "p-3 overflow-auto grid [place-items:center] rounded-[8px] bg-info-soft",
  pdfCanvasWrap: "relative leading-[0] [&_canvas]:shadow-[0_6px_20px_rgba(15,_23,_42,_0.14)]",
  pdfHighlight: "absolute [background:rgba(241,_196,_15,_0.42)] rounded-[2px] [mix-blend-mode:multiply] pointer-events-none",
  pdfHint: "py-[0.55rem] px-[0.7rem] absolute left-3.5 bottom-3.5 max-w-[min(420px,_calc(100%_-_28px))] rounded-[8px] [background:color-mix(in_srgb,_var(--panel)_94%,_transparent)] shadow-[var(--shadow-sm)] text-[color:var(--text-muted)] text-[0.82rem] leading-[1.35]",
} as const;
