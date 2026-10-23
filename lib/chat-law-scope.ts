// Qué leyes puede usar el Chat jurídico como fundamento.
//
// Decisión de producto: el chat responde sobre contratación pública y solo
// toma como LEY la Ley 32069 (vigente) y la Ley 30225 (anterior). Las demás
// leyes que están en la biblioteca —p. ej. la Ley 27444 del procedimiento
// administrativo general— se consultan en Normativa y Búsqueda documental,
// pero no se usan para fundamentar una respuesta del chat. Si una respuesta
// necesita una norma supletoria, la cita el propio documento (Reglamento,
// opinión, acuerdo) y el chat lo declara como información faltante en vez de
// completarlo con una ley que no está en este alcance.
//
// Solo restringe documentos de tipo `ley`: reglamentos, directivas y demás
// criterios oficiales siguen entrando por su propio camino.

export const CHAT_ALLOWED_LAW_NUMBERS = ["32069", "30225"] as const;

type SourceLike = {
  documentType: string;
  documentNumber?: string | null;
  documentTitle?: string | null;
};

/** Deja solo los dígitos: "N.° 32069", "32069-2024" y "Ley 32069" → "32069". */
function leadingLawNumber(value: string): string | null {
  return value.match(/\d{4,6}/)?.[0] ?? null;
}

export function isChatLawAllowed(source: SourceLike): boolean {
  if (source.documentType !== "ley") return true;

  const allowed = CHAT_ALLOWED_LAW_NUMBERS as readonly string[];
  // El número guardado manda; el título solo sirve cuando el documento no lo
  // trae. Mirar el título primero admitiría "Ley 27444 modificada por la Ley
  // 32069", que sigue siendo la 27444.
  const number = source.documentNumber ? leadingLawNumber(source.documentNumber) : null;
  if (number) return allowed.includes(number);

  const fromTitle = source.documentTitle ? leadingLawNumber(source.documentTitle) : null;
  return fromTitle !== null && allowed.includes(fromTitle);
}
