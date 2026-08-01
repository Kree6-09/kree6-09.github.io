// Envoltorios sobre las Web Speech APIs nativas del navegador
// (reconocimiento y síntesis de voz), sin dependencias externas ni de pago.

export function soportaReconocimiento() {
  return typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function soportaSintesis() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function crearReconocedor({ onResultado, onError, onFin }) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return null;

  const reconocedor = new SpeechRecognition();
  reconocedor.lang = "es-CL";
  reconocedor.interimResults = false;
  reconocedor.maxAlternatives = 1;

  reconocedor.onresult = (evento) => {
    const texto = Array.from(evento.results)
      .map((r) => r[0].transcript)
      .join(" ");
    onResultado?.(texto);
  };
  reconocedor.onerror = (evento) => onError?.(evento.error);
  reconocedor.onend = () => onFin?.();

  return reconocedor;
}

export function hablar(texto) {
  if (!soportaSintesis()) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(texto);
  utterance.lang = "es-CL";
  utterance.rate = 1;
  window.speechSynthesis.speak(utterance);
}

export function detenerVoz() {
  if (soportaSintesis()) window.speechSynthesis.cancel();
}
