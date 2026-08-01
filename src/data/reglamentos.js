import { BCN_BUSCADOR_LEYES_URL } from "./fuentesOficiales.js";

// Leyes orgánicas constitucionales (LOC) y reglamentos que desarrollan y
// dan aplicación práctica a distintos capítulos de la Constitución.
// Los números de ley se listan como referencia orientativa: verifica
// siempre el texto y numeración vigente en Ley Chile (BCN) antes de citarlos.
export const reglamentos = [
  {
    name: "LOC del Congreso Nacional",
    ref: "Ley N.º 18.918",
    body: "Organiza el funcionamiento del Senado y la Cámara de Diputados: tramitación de leyes, comisiones y atribuciones internas.",
  },
  {
    name: "LOC de Votaciones Populares y Escrutinios",
    ref: "Ley N.º 18.700",
    body: "Regula cómo se organizan y escrutan las elecciones y los plebiscitos en Chile.",
  },
  {
    name: "LOC sobre Partidos Políticos",
    ref: "Ley N.º 18.603",
    body: "Establece los requisitos para formar, mantener y disolver partidos políticos.",
  },
  {
    name: "LOC de Bases Generales de la Administración del Estado",
    ref: "Ley N.º 18.575",
    body: "Fija los principios generales de organización y funcionamiento de los órganos del Estado.",
  },
  {
    name: "LOC de Municipalidades",
    ref: "Ley N.º 18.695",
    body: "Regula la organización, funciones y atribuciones de los municipios.",
  },
  {
    name: "LOC del Banco Central de Chile",
    ref: "Ley N.º 18.840",
    body: "Define la autonomía, organización y funciones del Banco Central.",
  },
  {
    name: "LOC del Tribunal Constitucional",
    ref: "Ley N.º 17.997",
    body: "Regula la organización y el procedimiento del Tribunal Constitucional.",
  },
  {
    name: "LOC de las Fuerzas Armadas",
    ref: "Ley N.º 18.948",
    body: "Establece normas básicas sobre la organización de las Fuerzas Armadas.",
  },
  {
    name: "Reglamentos internos del Senado y la Cámara de Diputados",
    ref: "Reglamentos de sala",
    body: "Normas internas que regulan la tramitación de proyectos de ley y el funcionamiento de las sesiones de cada cámara.",
  },
];

export const reglamentosSourceUrl = BCN_BUSCADOR_LEYES_URL;
