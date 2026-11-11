import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CHUNK_SIZE, MAX_CHUNK_CHARS } from "../lib/chunk-size";

// El chat y el indexador comparten el tamaño de los fragmentos. Estas pruebas leen el código fuente para que nadie vuelva a
// escribir un número propio en uno de los dos sitios (así se perdió la mitad de cada fragmento: ver lib/chunk-size.ts).
describe("tamaño de los fragmentos", () => {
  const indexador = readFileSync("lib/pdf-processing.ts", "utf8");
  const chat = readFileSync("lib/legal-chat.ts", "utf8");

  it("el máximo es lo que el indexador permite sin subdividir un artículo", () => {
    expect(MAX_CHUNK_CHARS).toBe(Math.floor(CHUNK_SIZE * 1.3));
    expect(MAX_CHUNK_CHARS).toBeGreaterThan(CHUNK_SIZE);
  });

  it("el indexador usa la constante común y no un número propio", () => {
    expect(indexador).toMatch(/const chunkSize = CHUNK_SIZE;/);
    expect(indexador).not.toMatch(/const chunkSize = \d+/);
    expect(indexador).toMatch(/content\.length <= MAX_CHUNK_CHARS/);
  });

  it("el chat recorta el extracto al máximo de un fragmento, no a un número menor", () => {
    expect(chat).toMatch(/excerpt: stripPageMarkers\(chunk\.content\)\.slice\(0, MAX_CHUNK_CHARS\)/);
    expect(chat).not.toMatch(/stripPageMarkers\(chunk\.content\)\.slice\(0, \d+\)/);
  });
  it("el ranking puntúa el mismo texto que antes: ampliar lo que ve el modelo no cambia lo que se elige (caso real: dos copias del art. 210 desplazaban al art. 209)", () => {
    expect(chat).toMatch(/const RANKING_EXCERPT_CHARS = 1400;/);
    // Las líneas que puntúan (coincidencia de palabras, cobertura, reranker) leen rankingText(), nunca el extracto entero.
    const puntuan = chat.split(/\r?\n/).filter((linea) => /lexicalCoverage\(query,/.test(linea) || /id: source\.chunkId, text:/.test(linea) || /\$\{source\.documentType\} \$\{source\.topic/.test(linea));
    expect(puntuan.length).toBeGreaterThanOrEqual(3);
    for (const linea of puntuan) expect(linea, linea.trim()).not.toMatch(/source\.excerpt/);
  });
});
