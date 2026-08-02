// Temas para el "Modo Debate": el usuario elige una postura y debe responder
// a una serie de contraargumentos generados por el motor de práctica,
// simulando una contraparte en un debate jurídico.

export const DEBATES = [
  {
    id: "debate-1",
    tema: "¿Debiera reducirse la edad de imputabilidad penal en Chile?",
    postura_a: "A favor de reducirla",
    postura_b: "En contra de reducirla",
    contraargumentos_para_a: [
      "La neurociencia muestra que el desarrollo cognitivo y de control de impulsos no se completa hasta bien entrada la juventud: ¿cómo se responde a esto?",
      "Reducir la edad podría vulnerar tratados internacionales de derechos del niño ratificados por Chile, ¿qué argumento jurídico lo justificaría?",
      "La evidencia comparada muestra que el efecto disuasivo de bajar la edad penal es débil frente a la inversión en prevención: ¿cómo rebate esto su postura?",
    ],
    contraargumentos_para_b: [
      "La percepción de impunidad ante delitos graves cometidos por menores genera desconfianza en el sistema, ¿cómo responde a esa preocupación ciudadana?",
      "Existen sistemas comparados con edades de imputabilidad más bajas que Chile: ¿por qué no adoptar ese estándar?",
      "El sistema actual de responsabilidad penal adolescente, ¿es realmente disuasivo frente a delitos graves reiterados?",
    ],
  },
  {
    id: "debate-2",
    tema: "¿Debiera reconocerse un régimen de responsabilidad objetiva más amplio en el derecho civil chileno?",
    postura_a: "A favor de ampliar la responsabilidad objetiva",
    postura_b: "En contra, manteniendo la regla general de culpa",
    contraargumentos_para_a: [
      "Ampliar la responsabilidad objetiva podría desincentivar actividades productivas legítimas por temor a litigios: ¿cómo responde a este argumento económico?",
      "El sistema de culpa (art. 2314 CC) permite matizar la responsabilidad según el reproche: ¿por qué renunciar a ese matiz?",
      "¿No sería más eficiente ampliar los seguros obligatorios en vez de modificar el estándar de responsabilidad?",
    ],
    contraargumentos_para_b: [
      "En actividades de riesgo (como el transporte o la industria), probar la culpa es extremadamente difícil para la víctima: ¿cómo se protege entonces a los afectados?",
      "El derecho comparado ya reconoce responsabilidad objetiva o agravada en varios ámbitos (ej. daño ambiental): ¿por qué Chile debiera ser la excepción?",
      "¿No genera la exigencia de culpa una desigualdad estructural entre grandes empresas y víctimas individuales?",
    ],
  },
  {
    id: "debate-3",
    tema: "¿Debiera fortalecerse el control preventivo de constitucionalidad de las leyes?",
    postura_a: "A favor de fortalecerlo",
    postura_b: "En contra, priorizando el control represivo",
    contraargumentos_para_a: [
      "Un control preventivo más fuerte podría convertir al Tribunal Constitucional en un 'tercer legislador': ¿cómo evita ese riesgo su propuesta?",
      "El control preventivo actúa sobre normas sin aplicación concreta: ¿no es mejor esperar un caso real (control represivo)?",
      "¿Cómo concilia esta propuesta con el principio de separación de poderes y la autonomía del Congreso?",
    ],
    contraargumentos_para_b: [
      "Sin un control preventivo robusto, leyes inconstitucionales podrían aplicarse por años antes de ser cuestionadas: ¿cómo responde a ese costo social?",
      "El control represivo depende de que alguien tenga interés y recursos para litigar: ¿no deja eso desprotegidos a grupos vulnerables?",
      "¿No es más eficiente prevenir la inconstitucionalidad antes de que la ley genere efectos, en vez de corregirla después?",
    ],
  },
];

export function debateAleatorio() {
  return DEBATES[Math.floor(Math.random() * DEBATES.length)];
}
