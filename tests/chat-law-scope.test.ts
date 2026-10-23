import { expect, it, vi } from "vitest";

vi.mock("@/lib/pinecone", () => ({ searchTextRecords: async () => [], rerankWithModel: async () => null }));
vi.mock("@/lib/supabase-server", () => ({
  supabaseRest: async () => [],
  supabaseUserRest: async () => [],
  writeAuditLog: async () => {},
  institutionalAuditDetails: (x: unknown) => x,
}));

import { CHAT_ALLOWED_LAW_NUMBERS, isChatLawAllowed } from "@/lib/chat-law-scope";
import { filterAnswerSources, type LegalSource } from "@/lib/legal-chat";

// Leyes tal como están hoy en la biblioteca (título y número guardados).
const LEYES = [
  { documentTitle: "Ley general de contrataciones publicas", documentNumber: "32069", permitida: true },
  { documentTitle: "Ley N.° 32069 — texto actualizado al 19.07.2026", documentNumber: "32069", permitida: true },
  { documentTitle: "Ley N.° 30225", documentNumber: "30225", permitida: true },
  { documentTitle: "Ley general de procedimiento administrativo del Estado", documentNumber: "27444", permitida: false },
  { documentTitle: "Ley N.° 32103", documentNumber: "32103", permitida: false },
  { documentTitle: "Ley N.° 32187", documentNumber: "32187", permitida: false },
];

it("el chat solo admite como ley la 32069 y la 30225", () => {
  expect([...CHAT_ALLOWED_LAW_NUMBERS].sort()).toEqual(["30225", "32069"]);
  for (const ley of LEYES) {
    expect(isChatLawAllowed({ documentType: "ley", ...ley }), ley.documentTitle).toBe(ley.permitida);
  }
});

it("reconoce el número aunque venga con prefijo o año", () => {
  for (const documentNumber of ["N.° 32069", "32069-2024", "Ley 30225"]) {
    expect(isChatLawAllowed({ documentType: "ley", documentNumber }), documentNumber).toBe(true);
  }
});

it("sin número guardado decide el título, y sin ninguno de los dos no pasa", () => {
  expect(isChatLawAllowed({ documentType: "ley", documentNumber: null, documentTitle: "Ley N.° 32069" })).toBe(true);
  expect(isChatLawAllowed({ documentType: "ley", documentNumber: null, documentTitle: "Ley general de procedimiento administrativo" })).toBe(false);
  expect(isChatLawAllowed({ documentType: "ley", documentNumber: null, documentTitle: null })).toBe(false);
});

it("el número guardado manda sobre una mención en el título", () => {
  expect(isChatLawAllowed({ documentType: "ley", documentNumber: "27444", documentTitle: "Ley 27444 modificada por la Ley 32069" })).toBe(false);
});

it("solo restringe leyes: reglamentos, directivas y criterios no se tocan", () => {
  for (const documentType of ["reglamento", "directiva", "opinion", "resolucion", "acuerdo_sala_plena", "pronunciamiento", "guia_instructivo"]) {
    expect(isChatLawAllowed({ documentType, documentNumber: "27444", documentTitle: "cita la Ley 27444" }), documentType).toBe(true);
  }
});

it("las fuentes del chat excluyen leyes ajenas y conservan el resto", () => {
  const fuente = (documentType: string, documentTitle: string, documentNumber: string | null) =>
    ({ documentType, documentTitle, documentNumber, chunkId: `${documentType}-${documentNumber}` }) as unknown as LegalSource;
  const entrada = [
    ...LEYES.map((l) => fuente("ley", l.documentTitle, l.documentNumber)),
    fuente("reglamento", "Reglamento de la Ley 32069", "009-2025-EF"),
    fuente("acuerdo_sala_plena", "Acuerdo de Sala Plena N.° 002-2025/TCP", "02-2025/TCP"),
    fuente("bases_integradas", "Modelo de bases", null),
  ];
  const salida = filterAnswerSources(entrada).map((s) => s.chunkId);
  expect(salida).toEqual(["ley-32069", "ley-32069", "ley-30225", "reglamento-009-2025-EF", "acuerdo_sala_plena-02-2025/TCP"]);
});
