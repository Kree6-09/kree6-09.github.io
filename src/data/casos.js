// Banco de casos para el "Simulador de casos". El motor de corrección es
// una rúbrica basada en palabras clave y estructura (sin IA externa):
// evalúa si el análisis del usuario menciona los conceptos jurídicos
// esperados y si sigue una estructura de análisis jurídico básica.

export const CASOS = [
  {
    id: "caso-1",
    area: "civil",
    titulo: "Incumplimiento de contrato de compraventa",
    hechos:
      "Ana vende a Pedro un vehículo por $5.000.000, pagaderos al contado contra la entrega. Pedro paga íntegramente el precio, pero Ana se niega a entregar el vehículo alegando que encontró un mejor comprador.",
    pregunta:
      "Analiza jurídicamente la situación: ¿qué figura contractual existe, qué obligaciones ha incumplido Ana y qué acciones puede ejercer Pedro?",
    palabrasClave: [
      { termino: "compraventa", peso: 2 },
      { termino: "contrato", peso: 1 },
      { termino: "obligación de entregar", peso: 2 },
      { termino: "incumplimiento", peso: 2 },
      { termino: "resolución", peso: 2 },
      { termino: "cumplimiento forzado", peso: 2 },
      { termino: "indemnización", peso: 2 },
      { termino: "condición resolutoria tácita", peso: 2 },
      { termino: "1489", peso: 1 },
    ],
    modelo:
      "Existe un contrato de compraventa perfeccionado (arts. 1793 y ss. CC), en que Ana es vendedora y Pedro comprador. Ana incumplió su obligación de entregar la cosa vendida. Conforme al art. 1489 CC (condición resolutoria tácita), Pedro, que ya cumplió pagando el precio, puede pedir a su arbitrio el cumplimiento forzado del contrato o su resolución, en ambos casos con indemnización de perjuicios.",
  },
  {
    id: "caso-2",
    area: "penal",
    titulo: "Sustracción de especies en tienda",
    hechos:
      "Juan ingresa a una tienda, toma un producto de bajo valor y lo esconde en su chaqueta con intención de no pagarlo. Un guardia lo detiene antes de que salga del local, encontrando el producto escondido.",
    pregunta:
      "¿En qué etapa del iter criminis se encuentra la conducta de Juan? Fundamenta si existe delito, tentativa o delito frustrado, y qué delito podría configurarse.",
    palabrasClave: [
      { termino: "hurto", peso: 2 },
      { termino: "tentativa", peso: 2 },
      { termino: "iter criminis", peso: 2 },
      { termino: "principio de ejecución", peso: 2 },
      { termino: "apropiación", peso: 1 },
      { termino: "ánimo de señor y dueño", peso: 1 },
      { termino: "artículo 7", peso: 1 },
    ],
    modelo:
      "La conducta de Juan configura una tentativa de hurto (arts. 432 y 7 inciso final del Código Penal): hay principio de ejecución por hechos directos (esconder la especie con ánimo de apropiación), pero faltan hechos para su complemento porque fue detenido antes de sacar el producto del local y consumar la apropiación.",
  },
  {
    id: "caso-3",
    area: "laboral",
    titulo: "Despido sin causa justificada",
    hechos:
      "Marcela trabaja hace 3 años en una empresa. Un día su empleador le comunica verbalmente que está despedida 'porque ya no la necesita', sin entregarle carta de despido ni pagarle las indemnizaciones correspondientes.",
    pregunta:
      "¿Qué irregularidades presenta este despido y qué acciones y derechos tiene Marcela frente a la empresa?",
    palabrasClave: [
      { termino: "carta de despido", peso: 2 },
      { termino: "causal", peso: 2 },
      { termino: "necesidades de la empresa", peso: 1 },
      { termino: "indemnización", peso: 2 },
      { termino: "años de servicio", peso: 1 },
      { termino: "despido injustificado", peso: 2 },
      { termino: "aviso previo", peso: 1 },
      { termino: "juzgado de letras del trabajo", peso: 2 },
    ],
    modelo:
      "El despido es irregular porque no se comunicó por escrito ni se invocó una causal legal (art. 162 y 454 Código del Trabajo), y no se pagaron las indemnizaciones. Marcela puede reclamar ante el Juzgado de Letras del Trabajo, solicitando que se declare injustificado el despido y demandando el aviso previo, la indemnización por años de servicio y el incremento legal correspondiente.",
  },
  {
    id: "caso-4",
    area: "constitucional",
    titulo: "Corte de suministro eléctrico sin aviso",
    hechos:
      "Una empresa distribuidora de electricidad corta el suministro a un barrio completo sin previo aviso y sin causa técnica justificada, afectando a decenas de familias durante varios días en pleno invierno.",
    pregunta:
      "¿Qué garantías constitucionales podrían verse afectadas y qué acción constitucional podrían interponer los afectados?",
    palabrasClave: [
      { termino: "recurso de protección", peso: 3 },
      { termino: "garantías constitucionales", peso: 1 },
      { termino: "corte de apelaciones", peso: 2 },
      { termino: "artículo 20", peso: 1 },
      { termino: "arbitrariedad", peso: 1 },
      { termino: "derecho de propiedad", peso: 1 },
      { termino: "integridad", peso: 1 },
    ],
    modelo:
      "Los afectados pueden interponer un recurso de protección (art. 20 CPR) ante la Corte de Apelaciones respectiva, por un acto arbitrario e ilegal que afecta garantías como la integridad física y psíquica, y el derecho de propiedad sobre bienes incorporales (el derecho al suministro contratado), solicitando el restablecimiento del imperio del derecho.",
  },
  {
    id: "caso-5",
    area: "procesal",
    titulo: "Sentencia dictada sin escuchar a una de las partes",
    hechos:
      "En un juicio civil, el tribunal dicta sentencia definitiva sin haber notificado a una de las partes de la fecha de la audiencia de prueba, impidiéndole presentar sus testigos y alegatos.",
    pregunta:
      "¿Qué principio procesal se ha vulnerado y qué recursos podría interponer la parte afectada?",
    palabrasClave: [
      { termino: "bilateralidad de la audiencia", peso: 3 },
      { termino: "debido proceso", peso: 2 },
      { termino: "nulidad procesal", peso: 2 },
      { termino: "casación en la forma", peso: 2 },
      { termino: "notificación", peso: 1 },
      { termino: "indefensión", peso: 1 },
    ],
    modelo:
      "Se vulneró el principio de bilateralidad de la audiencia y el debido proceso, al no notificarse correctamente a la parte, dejándola en indefensión. Puede solicitarse la nulidad procesal del acto viciado y, según la etapa, interponerse un recurso de casación en la forma por haberse dictado la sentencia con omisión de trámites esenciales.",
  },
];

export function casosPorArea(areaId) {
  return CASOS.filter((c) => c.area === areaId);
}
