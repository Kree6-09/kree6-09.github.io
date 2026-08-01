// Motor de corrección propio, basado en reglas (sin IA externa ni costo).
// Evalúa un texto libre contra una rúbrica de palabras clave ponderadas y
// una revisión estructural básica, entregando retroalimentación accionable.

function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // quita tildes (marcas diacríticas tras NFD)
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function evaluarConRubrica(textoUsuario, palabrasClave) {
  const normalizado = normalizar(textoUsuario);
  const pesoTotal = palabrasClave.reduce((acc, p) => acc + p.peso, 0);

  const encontradas = [];
  const faltantes = [];
  let pesoObtenido = 0;

  for (const clave of palabrasClave) {
    const terminoNorm = normalizar(clave.termino);
    if (normalizado.includes(terminoNorm)) {
      encontradas.push(clave.termino);
      pesoObtenido += clave.peso;
    } else {
      faltantes.push(clave.termino);
    }
  }

  const puntajeContenido = pesoTotal > 0 ? pesoObtenido / pesoTotal : 0;

  const palabras = textoUsuario.trim().split(/\s+/).filter(Boolean);
  const longitudOk = palabras.length >= 25;
  const tieneConclusion = /(por lo tanto|en consecuencia|en conclusion|en conclusión|conclusion|conclusión)/i.test(
    normalizado
  );
  const tieneFundamentoNormativo = /(articulo|artículo|art\.|ley|codigo|código)/i.test(normalizado);

  let bonusEstructura = 0;
  if (longitudOk) bonusEstructura += 0.05;
  if (tieneConclusion) bonusEstructura += 0.05;
  if (tieneFundamentoNormativo) bonusEstructura += 0.05;

  const puntajeFinal = Math.min(1, puntajeContenido * 0.85 + bonusEstructura);
  const porcentaje = Math.round(puntajeFinal * 100);

  let nivel;
  if (porcentaje >= 80) nivel = "Muy bien fundamentado";
  else if (porcentaje >= 55) nivel = "Aceptable, con espacio de mejora";
  else if (porcentaje >= 30) nivel = "Insuficiente";
  else nivel = "Muy insuficiente";

  const sugerencias = [];
  if (!longitudOk) sugerencias.push("Desarrolla más tu análisis: intenta explicar el razonamiento con más detalle.");
  if (!tieneFundamentoNormativo) sugerencias.push("Cita la norma o artículo aplicable para fundamentar tu respuesta.");
  if (!tieneConclusion) sugerencias.push("Cierra tu análisis con una conclusión explícita.");
  if (faltantes.length > 0) {
    sugerencias.push(`Considera mencionar: ${faltantes.slice(0, 4).join(", ")}.`);
  }

  return {
    porcentaje,
    nivel,
    encontradas,
    faltantes,
    sugerencias,
  };
}

// Evaluación ligera para el modo debate: no compara contra una rúbrica de
// caso, sino que da retroalimentación general sobre la calidad argumentativa
// de una réplica a un contraargumento.
export function evaluarArgumento(texto) {
  const normalizado = normalizar(texto);
  const palabras = texto.trim().split(/\s+/).filter(Boolean);

  const desarrollada = palabras.length >= 20;
  const citaNorma = /(articulo|artículo|art\.|ley|codigo|código|constitucion|constitución)/i.test(normalizado);
  const reconoceContraparte = /(si bien|aunque|no obstante|sin embargo|es cierto que)/i.test(normalizado);

  const puntos = [desarrollada, citaNorma, reconoceContraparte].filter(Boolean).length;

  const comentarios = [];
  if (!desarrollada) comentarios.push("Intenta extender un poco más tu argumento.");
  if (!citaNorma) comentarios.push("Podrías reforzar tu réplica citando una norma o principio jurídico.");
  if (!reconoceContraparte) {
    comentarios.push("Reconocer el punto de la contraparte antes de refutarlo suele fortalecer el argumento.");
  }

  let valoracion;
  if (puntos === 3) valoracion = "Réplica sólida";
  else if (puntos === 2) valoracion = "Buena réplica, con espacio de mejora";
  else if (puntos === 1) valoracion = "Réplica básica";
  else valoracion = "Necesitas desarrollar más tu argumento";

  return { valoracion, comentarios };
}
