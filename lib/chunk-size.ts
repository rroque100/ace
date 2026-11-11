// Tamaño de los fragmentos (chunks) de la biblioteca, en un solo lugar.
//
// Lo usan dos sitios que antes tenían cada uno su número: el indexador (lib/pdf-processing.ts), que decide cuánto texto cabe en un
// fragmento, y el chat (lib/legal-chat.ts, chunkToSource), que decide cuánto de cada fragmento llega al modelo y a la verificación.
// Cuando el chat recortaba a 1 400 caracteres y el indexador cortaba a 2 600, casi la mitad del texto de cada fragmento no se veía:
// en el art. 210 del Reglamento de la Ley 32069 (fragmento de 2 240 caracteres) la frase «deduciendo dicho monto de las
// valorizaciones…», que responde quién asume el costo, quedaba fuera, y el chat contestaba «no se especifica en las fuentes
// recuperadas». Con una constante común, subir o bajar el tamaño de los fragmentos no vuelve a dejar el chat leyendo la mitad.

/** Tamaño objetivo de un fragmento al indexar. */
export const CHUNK_SIZE = 2600;

/**
 * Lo más largo que puede salir un fragmento. Un artículo que cabe en 1,3 veces el tamaño objetivo no se subdivide (ver
 * lib/pdf-processing.ts), así que hay fragmentos de hasta este tamaño.
 */
export const MAX_CHUNK_CHARS = Math.floor(CHUNK_SIZE * 1.3);
