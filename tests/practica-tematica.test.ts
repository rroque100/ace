import { describe, expect, it } from "vitest";
import { catalogoBalotarios } from "@/lib/balotarios-catalogo";
import { ETIQUETAS_TEMA, SECCION_POR_PREGUNTA, preguntasDeTema } from "@/lib/cursos/practica-tematica";

describe("práctica por tema", () => {
  const todas = catalogoBalotarios.flatMap((b) => b.preguntas);

  it("todas las preguntas de los balotarios tienen tema asignado", () => {
    expect(todas.every((q) => SECCION_POR_PREGUNTA[q.id])).toBe(true);
    expect(Object.keys(SECCION_POR_PREGUNTA).length).toBe(todas.length);
  });

  it("cada tema reúne preguntas de los cinco balotarios", () => {
    for (const t of ETIQUETAS_TEMA) {
      const qs = preguntasDeTema(catalogoBalotarios, t.valor);
      expect(qs.length, t.valor).toBeGreaterThan(40);
      expect(new Set(qs.map((q) => q.id.split("-")[0])).size, t.valor).toBe(5);
    }
  });

  it("las etiquetas cubren exactamente los cuatro temas", () => {
    expect(ETIQUETAS_TEMA.map((t) => t.valor).sort()).toEqual(
      ["actos-preparatorios", "ejecucion-contractual", "fase-seleccion", "obras"],
    );
  });
});
