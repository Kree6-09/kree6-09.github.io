# Estrado

Aplicación web de acceso libre para practicar exámenes de derecho chileno. No requiere registro, inicio de sesión ni cuentas: cualquier persona puede entrar y practicar.

## Modos de práctica

- **Test rápido**: preguntas de opción múltiple por área (constitucional, civil, procesal, penal, laboral), con retroalimentación inmediata.
- **Simulador de casos**: se plantea un caso y el usuario redacta su análisis jurídico; un motor de corrección por rúbrica de palabras clave y estructura entrega un puntaje y sugerencias.
- **Práctica oral**: el usuario responde en voz alta usando el micrófono (Web Speech API del navegador); la respuesta se transcribe, se evalúa igual que en el simulador de casos y se puede recibir la retroalimentación hablada.
- **Modo debate**: el usuario elige una postura sobre un tema jurídico y debe responder a una serie de contraargumentos, recibiendo comentarios sobre la calidad de sus réplicas.

## Sobre el motor de "IA"

El motor de evaluación es un sistema de reglas propio (coincidencia de conceptos clave ponderados + revisión estructural del texto), **no** utiliza ninguna API externa de pago ni requiere claves de API. Esto permite que la app funcione 100% en el navegador, sin backend ni costos por uso.

## Progreso

El progreso (resultados de tests, casos, práctica oral y debates) se guarda únicamente en `localStorage` del navegador del usuario. No hay cuentas ni sincronización entre dispositivos.

## Desarrollo

```bash
pnpm install   # o npm install
pnpm dev       # servidor de desarrollo
pnpm build     # build de producción (carpeta dist/)
```

## Estructura

```
src/
  data/        # bancos de preguntas, casos y debates
  utils/       # motor de corrección, almacenamiento local y utilidades de voz
  components/  # un componente por modo de práctica
  App.jsx      # navegación entre modos (sin router externo)
```

## Aviso

El contenido tiene fines de estudio y práctica. Antes de usarlo en un contexto real, verifica siempre la normativa vigente en fuentes oficiales.
