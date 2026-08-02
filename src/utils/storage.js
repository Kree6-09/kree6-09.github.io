// Progreso guardado localmente en el navegador (sin cuentas ni backend).
// Al no haber login, cada dispositivo/navegador mantiene su propio historial.

const KEY = "estrado:progreso:v1";

function leer() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw
      ? JSON.parse(raw)
      : { quizzes: [], casos: [], oral: [], debates: [] };
  } catch {
    return { quizzes: [], casos: [], oral: [], debates: [] };
  }
}

function guardar(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // localStorage no disponible (modo privado, cuota excedida, etc.): se ignora.
  }
}

export function registrarQuiz({ area, correctas, total }) {
  const data = leer();
  data.quizzes.push({ area, correctas, total, fecha: new Date().toISOString() });
  guardar(data);
}

export function registrarCaso({ casoId, porcentaje }) {
  const data = leer();
  data.casos.push({ casoId, porcentaje, fecha: new Date().toISOString() });
  guardar(data);
}

export function registrarOral({ preguntaId, porcentaje }) {
  const data = leer();
  data.oral.push({ preguntaId, porcentaje, fecha: new Date().toISOString() });
  guardar(data);
}

export function registrarDebate({ debateId, rondas }) {
  const data = leer();
  data.debates.push({ debateId, rondas, fecha: new Date().toISOString() });
  guardar(data);
}

export function obtenerResumen() {
  const data = leer();
  const totalQuizPreguntas = data.quizzes.reduce((acc, q) => acc + q.total, 0);
  const totalQuizCorrectas = data.quizzes.reduce((acc, q) => acc + q.correctas, 0);

  const promedioCasos =
    data.casos.length > 0
      ? Math.round(data.casos.reduce((acc, c) => acc + c.porcentaje, 0) / data.casos.length)
      : null;

  const promedioOral =
    data.oral.length > 0
      ? Math.round(data.oral.reduce((acc, o) => acc + o.porcentaje, 0) / data.oral.length)
      : null;

  return {
    quizzesRealizados: data.quizzes.length,
    aciertosQuiz: totalQuizCorrectas,
    totalQuizPreguntas,
    casosRealizados: data.casos.length,
    promedioCasos,
    practicasOrales: data.oral.length,
    promedioOral,
    debatesRealizados: data.debates.length,
  };
}

export function borrarProgreso() {
  guardar({ quizzes: [], casos: [], oral: [], debates: [] });
}
