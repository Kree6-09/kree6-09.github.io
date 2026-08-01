import { BCN_LEYCHILE_URL } from "./fuentesOficiales.js";

// Cronología educativa, no un listado legal exhaustivo. Para el detalle
// verbatim y la numeración exacta de cada ley de reforma, se enlaza a Ley
// Chile (BCN), que mantiene el registro oficial y actualizado.
export const reformas = [
  {
    year: "1980",
    title: "Aprobación y entrada en vigencia",
    body: "La Constitución fue aprobada mediante un plebiscito en 1980, durante el régimen militar, y comenzó a regir en 1981 bajo un esquema transitorio hasta el retorno a la democracia.",
  },
  {
    year: "1989",
    title: "Reformas previas al retorno a la democracia",
    body: "Antes de la vuelta al gobierno civil se negoció un primer paquete de reformas (Ley N.º 18.825) que morigeró algunos de los aspectos más cuestionados del texto original, como el rol del Consejo de Seguridad Nacional y el reconocimiento del pluralismo político.",
  },
  {
    year: "1991–2000",
    title: "Ajustes durante la transición",
    body: "En la década de 1990 se aprobaron reformas puntuales sobre integración regional, composición del Congreso, Poder Judicial e igualdad entre hombres y mujeres, entre otras materias.",
  },
  {
    year: "2005",
    title: "Gran reforma constitucional (Ley N.º 20.050)",
    body: "Impulsada durante el gobierno de Ricardo Lagos, introdujo cerca de 54 modificaciones: eliminó los senadores designados y vitalicios, redujo el período presidencial de 6 a 4 años y devolvió al Presidente la facultad de remover a los comandantes en jefe de las Fuerzas Armadas, entre otros cambios. El texto refundido resultante es la base de la Constitución vigente.",
  },
  {
    year: "2019–2020",
    title: "Habilitación del proceso constituyente (Ley N.º 21.200)",
    body: "Tras el estallido social de octubre de 2019, el Congreso aprobó la Ley N.º 21.200, que incorporó un capítulo transitorio habilitando un plebiscito nacional para decidir si se redactaba una nueva Constitución y bajo qué mecanismo.",
  },
  {
    year: "2020–2023",
    title: "Dos procesos constituyentes, dos propuestas rechazadas",
    body: "En el plebiscito de entrada de octubre de 2020 la ciudadanía aprobó iniciar un proceso constituyente. La propuesta de la Convención Constitucional fue rechazada en el plebiscito de salida de septiembre de 2022. Un segundo proceso, a cargo de un Consejo Constitucional electo, produjo una nueva propuesta que también fue rechazada en diciembre de 2023.",
  },
  {
    year: "Hoy",
    title: "Sigue vigente la Constitución de 1980, reformada",
    body: "Al no aprobarse ninguna de las dos propuestas de nueva Constitución, continúa rigiendo el texto de 1980 con todas las reformas acumuladas hasta la fecha.",
  },
];

export const reformasSourceUrl = BCN_LEYCHILE_URL;
