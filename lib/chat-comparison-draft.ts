import {z} from "zod";
import {citedSourceNumbers} from "./chat-source-locations";
import {REGIME_COMPARISON_HEADERS,type Regime} from "./chat-regime";
// `sources` puede faltar en una fila: el modelo, al citar ya en la celda («… [F2]» | «no consta en las fuentes recuperadas»), a
// veces lo omite. Exigirlo en el esquema descartaba la tabla ENTERA por una fila así (4 de 5 corridas de comparar-sin-nombrar-numeros
// el 2026-11-11, publicadas como «Lectura del documento» de un solo artículo). Lo que se exige es que cada fila cite alguna fuente,
// en sus celdas o en `sources`; la que no cite ninguna cae sola (ver cites).
const schema=z.object({headers:z.array(z.string().trim().min(1).max(150)).min(2).max(4),rows:z.array(z.object({cells:z.array(z.string().trim().min(1).max(1200)).min(2).max(4),sources:z.array(z.union([z.number().int().positive(),z.string().regex(/^F[1-9]\d*$/).transform(value=>Number(value.slice(1)))])).max(8).default([])})).min(1).max(12)});
type Row=z.infer<typeof schema>["rows"][number];
const cites=(row:Row)=>[...row.sources,...citedSourceNumbers(row.cells.join(" "))];

/**
 * Comparación de la Ley 30225 con la 32069: cada columna solo admite fuentes de su régimen. Lo pide el prompt, pero el modelo lo
 * incumplía: comparó la Ley 30225 [F1] con el D.Leg. 1444 [F2] —una modificatoria de la propia 30225— bajo el encabezado
 * «Decreto Legislativo N.° 1444», la auditoría respaldó cada celda (los textos SÍ decían eso) y se publicó como «qué cambió con la
 * nueva ley» sin nombrar la 32069 (medido el 2026-11-11). Las celdas eran fieles a su fuente; lo falso era la columna. Por eso se
 * comprueba aquí, con el régimen deducido del identificador de cada fuente (el mismo que ve el modelo), y no se deja al auditor.
 * Columna 1: régimen anterior; columna 2: vigente. Las fuentes de `sources` que no están en ninguna celda van a la columna de su
 * régimen; una de régimen no determinable no cabe en ninguna y descarta la fila.
 */
function regimeRow(row:Row,regimes:ReadonlyArray<Regime|null>):Row["cells"]|null {
 if(row.cells.length!==3)return null;
 const columns:Regime[]=["30225","32069"];
 const cited=row.cells.map(cell=>citedSourceNumbers(cell));
 for(const [offset,regime] of columns.entries())if(cited[offset+1].some(source=>regimes[source-1]!==regime))return null;
 const present=new Set(cited.flat()),cells=[...row.cells];
 for(const source of new Set(row.sources)){
  if(present.has(source))continue;
  const column=columns.indexOf(regimes[source-1] as Regime);
  if(column<0)return null;
  cells[column+1]+=` [F${source}]`;
 }
 return cells;
}

/**
 * Table formatting is built by the server; every header and cell is still audited.
 * `regimes` (régimen de cada fuente, en orden F1, F2…) activa la comparación de regímenes: encabezados fijos y columnas comprobadas.
 */
export function comparisonDraft(raw:string,sourceCount:number,regimes?:ReadonlyArray<Regime|null>) {
 try {
  const parsed=schema.parse(JSON.parse(raw.replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/,"")));
  const escape=(text:string)=>text.replace(/\|/g," · ").replace(/[\r\n]+/g," ");
  const rows=parsed.rows.filter(row=>row.cells.length===parsed.headers.length&&cites(row).length>0&&cites(row).every(source=>source<=sourceCount));
  const headers=regimes?[...REGIME_COMPARISON_HEADERS]:parsed.headers;
  const lines=regimes?rows.map(row=>regimeRow(row,regimes)).filter((cells):cells is string[]=>cells!==null):rows.map(row=>{
   const present=new Set(citedSourceNumbers(row.cells.join(" "))),extra=[...new Set(row.sources)].filter(source=>!present.has(source));
   return row.cells.map((cell,index)=>index===row.cells.length-1&&extra.length?`${cell} ${extra.map(source=>`[F${source}]`).join(" ")}`:cell);
  });
  if(!lines.length)return "No se pudo completar una comparación respaldada con las fuentes recuperadas.";
  return ["**Comparación**",`| ${headers.map(escape).join(" | ")} |`,`| ${headers.map(()=>"---").join(" | ")} |`,...lines.map(cells=>`| ${cells.map(escape).join(" | ")} |`)].join("\n");
 }catch{return "No se pudo completar el formato de comparación; no se publicó una tabla incompleta.";}
}
