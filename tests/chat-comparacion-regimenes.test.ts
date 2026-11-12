import { describe, expect, it } from "vitest";
import { comparisonDraft } from "@/lib/chat-comparison-draft";
import { REGIME_COMPARISON_HEADERS, regimeComparisonJsonInstruction, sourceRegime } from "@/lib/chat-regime";

// «¿Qué cambió entre la ley anterior y la nueva ley de contrataciones en materia de garantías?» (banco de oro,
// comparar-sin-nombrar-numeros) se contestó comparando la Ley 30225 con el D.Leg. 1444 —una modificatoria de la propia 30225— como
// si fuera la ley nueva: 5 de 5 corridas el 2026-11-11, sin nombrar la 32069. El prompt JSON de comparación reemplazaba al general
// y con él la regla de columnas por régimen. Estas son las fuentes que recuperó aquella pregunta, en el mismo orden.
const FUENTES = [
  { documentType: "ley", documentNumber: "30225", documentTitle: "Ley N.° 30225" },
  { documentType: "ley", documentNumber: "1444", documentTitle: "Decreto Legislativo N.° 1444" },
  { documentType: "reglamento", documentNumber: "344-2018-EF", documentTitle: "Decreto Supremo N.° 344-2018-EF — Reglamento de la Ley N.° 30225, Ley de Contrataciones del Estado" },
  { documentType: "ley", documentNumber: "32069", documentTitle: "Ley N.° 32069 — texto actualizado al 19.07.2026" },
  { documentType: "ley", documentNumber: null, documentTitle: "Ley general de contrataciones publicas" },
  { documentType: "reglamento", documentNumber: null, documentTitle: "Reglamento de la ley general de contrataciones publicas 32069" },
  { documentType: "ley", documentNumber: "1071", documentTitle: "Decreto Legislativo N.° 1071" },
];
const REGIMENES = FUENTES.map((fuente) => sourceRegime(fuente));
const ANTERIOR = [1, 2, 3];
const VIGENTE = [4, 5, 6];
const SIN_REGIMEN = 7;

const tabla = (headers: string[], rows: Array<{ cells: string[]; sources: number[] }>) => JSON.stringify({ headers, rows });
const fila = (a: number, b: number) => ({ cells: ["Tipos de garantías", `Fiel cumplimiento y adelantos [F${a}]`, `Fiel cumplimiento, adelantos y prestaciones accesorias [F${b}]`], sources: [a, b] });

describe("comparación de la Ley 30225 con la 32069", () => {
  it("las fuentes del caso real se clasifican como las ve el modelo", () => {
    expect(REGIMENES).toEqual(["30225", "30225", "30225", "32069", "32069", "32069", null]);
  });

  it("la respuesta real del modelo (Ley 30225 frente al D.Leg. 1444) no se publica como tabla", () => {
    const real = tabla(["Aspecto", "Ley N.° 30225 (Artículo 33)", "Decreto Legislativo N.° 1444 (Artículo 33)"], [fila(1, 2)]);
    const borrador = comparisonDraft(real, FUENTES.length, REGIMENES);
    expect(borrador).not.toContain("| Aspecto");
    expect(borrador).not.toContain("Decreto Legislativo N.° 1444");
  });

  it("cualquier fuente del régimen anterior en la columna de la Ley 32069 descarta la fila", () => {
    for (const anterior of ANTERIOR) for (const intrusa of [...ANTERIOR, SIN_REGIMEN]) {
      expect(comparisonDraft(tabla(["Aspecto", "A", "B"], [fila(anterior, intrusa)]), FUENTES.length, REGIMENES)).not.toContain("| Aspecto");
    }
  });

  it("una fuente vigente en la columna de la Ley 30225 descarta la fila", () => {
    for (const vigente of VIGENTE) for (const otra of VIGENTE) {
      expect(comparisonDraft(tabla(["Aspecto", "A", "B"], [fila(vigente, otra)]), FUENTES.length, REGIMENES)).not.toContain("| Aspecto");
    }
  });

  it("cada par válido se publica con los dos números de ley a la vista, aunque el modelo escriba «ley anterior» y «nueva ley»", () => {
    for (const anterior of ANTERIOR) for (const vigente of VIGENTE) {
      const borrador = comparisonDraft(tabla(["Aspecto", "Ley anterior", "Nueva ley"], [fila(anterior, vigente)]), FUENTES.length, REGIMENES);
      expect(borrador).toContain(`| ${REGIME_COMPARISON_HEADERS.join(" | ")} |`);
      expect(borrador).toContain("30225");
      expect(borrador).toContain("32069");
      expect(borrador).toContain(`[F${anterior}]`);
      expect(borrador).toContain(`[F${vigente}]`);
    }
  });

  it("«no consta» en una columna es válido; las filas malas caen y las buenas quedan", () => {
    const borrador = comparisonDraft(tabla(["Aspecto", "A", "B"], [
      { cells: ["Plazo de ejecución", "Tres días hábiles [F2]", "no consta en las fuentes recuperadas"], sources: [2] },
      fila(1, 2),
      fila(1, 4),
    ]), FUENTES.length, REGIMENES);
    expect(borrador).toContain("| Plazo de ejecución | Tres días hábiles [F2] | no consta en las fuentes recuperadas |");
    expect(borrador).toContain("[F4]");
    expect(borrador.match(/^\| Tipos de garantías/gm)).toHaveLength(1);
  });

  it("una fuente de `sources` que no está en ninguna celda va a la columna de su régimen, o descarta la fila si no tiene", () => {
    const sinCitar = (extra: number) => tabla(["Aspecto", "A", "B"], [{ cells: ["Garantías", "Fiel cumplimiento [F1]", "Prestaciones accesorias [F4]"], sources: [1, 4, extra] }]);
    for (const extra of ANTERIOR.filter((n) => n !== 1)) expect(comparisonDraft(sinCitar(extra), FUENTES.length, REGIMENES)).toContain(`Fiel cumplimiento [F1] [F${extra}] |`);
    for (const extra of VIGENTE.filter((n) => n !== 4)) expect(comparisonDraft(sinCitar(extra), FUENTES.length, REGIMENES)).toContain(`Prestaciones accesorias [F4] [F${extra}] |`);
    expect(comparisonDraft(sinCitar(SIN_REGIMEN), FUENTES.length, REGIMENES)).not.toContain("| Aspecto");
  });

  it("una fila sin `sources` que cita en sus celdas no tira la tabla entera (y una que no cita nada cae sola)", () => {
    // Forma real de la corrida que se publicó como «Lectura del documento»: las filas con «no consta» llegaban sin `sources`.
    const raw = "```json\n" + JSON.stringify({ headers: [...REGIME_COMPARISON_HEADERS], rows: [
      fila(1, 4),
      { cells: ["Realización automática", "Honrarlas dentro de tres (3) días hábiles [F2]", "no consta en las fuentes recuperadas"] },
      { cells: ["Aspecto sin respaldo", "Algo sin cita", "Otra cosa sin cita"] },
    ] }) + "\n```";
    for (const regimenes of [REGIMENES, undefined]) {
      const borrador = comparisonDraft(raw, FUENTES.length, regimenes);
      expect(borrador).toContain("| Tipos de garantías |");
      expect(borrador).toContain("| Realización automática | Honrarlas dentro de tres (3) días hábiles [F2] | no consta en las fuentes recuperadas |");
      expect(borrador).not.toContain("Aspecto sin respaldo");
    }
  });

  it("una cita a una fuente que no existe descarta la fila, esté en la celda o en `sources`", () => {
    const fuera = FUENTES.length + 1;
    expect(comparisonDraft(tabla(["Aspecto", "A", "B"], [{ cells: ["Garantías", "Fiel cumplimiento [F1]", `Accesorias [F${fuera}]`], sources: [1] }]), FUENTES.length)).not.toContain("| Aspecto");
    expect(comparisonDraft(tabla(["Aspecto", "A", "B"], [{ cells: ["Garantías", "Fiel cumplimiento [F1]", "Accesorias [F4]"], sources: [1, 4, fuera] }]), FUENTES.length)).not.toContain("| Aspecto");
  });

  it("una comparación que no es de regímenes conserva los encabezados del modelo", () => {
    const borrador = comparisonDraft(tabla(["Aspecto", "Ley N.° 30225", "Decreto Legislativo N.° 1444"], [fila(1, 2)]), FUENTES.length);
    expect(borrador).toContain("| Aspecto | Ley N.° 30225 | Decreto Legislativo N.° 1444 |");
  });

  it("el prompt JSON de comparación lleva la regla de columnas y los encabezados que exige el servidor", () => {
    const texto = regimeComparisonJsonInstruction();
    expect(texto).toMatch(/modificatoria de la Ley 30225 NO es la «ley nueva»/);
    expect(texto).toMatch(/1341 y 1444/);
    expect(texto).toContain(JSON.stringify(REGIME_COMPARISON_HEADERS));
    expect(texto).toMatch(/no consta en las fuentes recuperadas/);
  });
});
