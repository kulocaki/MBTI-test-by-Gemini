import { Translation, LanguageCode } from './types';

export const languageNames: Record<LanguageCode, string> = {
  en: 'English',
  es: 'Español',
};

const en: Translation = {
  welcomeTitle: "Discover Your Personality Type",
  welcomeDescription: "Take our quick and easy MBTI-based personality test to understand yourself better and find careers that match your strengths.",
  startButton: "Start the Test",
  questionLabel: (current, total) => `Question ${current} of ${total}`,
  resultTitle: "You are an...",
  descriptionLabel: "Description",
  strengthsLabel: "Your Strengths",
  careersLabel: "Career Suggestions",
  restartButton: "Take the Test Again",
  shareButton: "Share Result",
  copiedButton: "Copied!",
  loadingTitle: "Analyzing Your Results...",
  loadingDescription: "We're calculating your personality type. This will only take a moment!",
  footerText: "Powered by Gemini",
  questions: [
    { question: "After a long week, you'd rather:", options: ["Go to a social gathering", "Stay in with a good book or movie"] },
    { question: "When learning something new, you prefer:", options: ["Practical, hands-on experience", "Exploring theories and concepts"] },
    { question: "When making a decision, you prioritize:", options: ["Logic and objective principles", "People's feelings and harmony"] },
    { question: "You feel more comfortable when your life is:", options: ["Planned and structured", "Spontaneous and flexible"] },
    { question: "In a group project, you are more likely to:", options: ["Take the lead and organize", "Contribute thoughtfully from the sidelines"] },
    { question: "You are more interested in:", options: ["The reality of what is", "The possibility of what could be"] },
    { question: "You tend to be more:", options: ["Firm-minded and direct", "Gentle-hearted and accommodating"] },
    { question: "Your workspace is usually:", options: ["Neat and organized", "A bit cluttered with ongoing projects"] },
    { question: "You recharge your energy by:", options: ["Interacting with people", "Spending time alone"] },
    { question: "When describing an event, you focus on:", options: ["Specific details and facts", "The overall impression and meaning"] },
    { question: "You are more swayed by:", options: ["A convincing argument", "A touching emotional appeal"] },
    { question: "When traveling, you prefer to:", options: ["Have a detailed itinerary", "Explore without a fixed plan"] },
  ]
};

const es: Translation = {
    welcomeTitle: "Descubre Tu Tipo de Personalidad",
    welcomeDescription: "Realiza nuestro rápido y sencillo test de personalidad basado en MBTI para entenderte mejor y encontrar carreras que coincidan con tus fortalezas.",
    startButton: "Comenzar el Test",
    questionLabel: (current, total) => `Pregunta ${current} de ${total}`,
    resultTitle: "Eres un...",
    descriptionLabel: "Descripción",
    strengthsLabel: "Tus Fortalezas",
    careersLabel: "Sugerencias de Carrera",
    restartButton: "Hacer el Test de Nuevo",
    shareButton: "Compartir Resultado",
    copiedButton: "¡Copiado!",
    loadingTitle: "Analizando Tus Resultados...",
    loadingDescription: "Estamos calculando tu tipo de personalidad. ¡Esto solo tomará un momento!",
    footerText: "Desarrollado con Gemini",
    questions: [
      { question: "Después de una larga semana, prefieres:", options: ["Ir a una reunión social", "Quedarte en casa con un buen libro o película"] },
      { question: "Al aprender algo nuevo, prefieres:", options: ["Experiencia práctica y directa", "Explorar teorías y conceptos"] },
      { question: "Al tomar una decisión, priorizas:", options: ["La lógica y los principios objetivos", "Los sentimientos de las personas y la armonía"] },
      { question: "Te sientes más cómodo cuando tu vida es:", options: ["Planificada y estructurada", "Espontánea y flexible"] },
      { question: "En un proyecto grupal, es más probable que:", options: ["Tomes la iniciativa y organices", "Contribuyas reflexivamente desde un segundo plano"] },
      { question: "Te interesa más:", options: ["La realidad de lo que es", "La posibilidad de lo que podría ser"] },
      { question: "Tiendes a ser más:", options: ["De mente firme y directo/a", "De corazón gentil y complaciente"] },
      { question: "Tu espacio de trabajo suele estar:", options: ["Ordenado y organizado", "Un poco desordenado con proyectos en curso"] },
      { question: "Recargas tu energía:", options: ["Interactuando con gente", "Pasando tiempo a solas"] },
      { question: "Al describir un evento, te centras en:", options: ["Detalles y hechos específicos", "La impresión general y el significado"] },
      { question: "Te dejas influir más por:", options: ["Un argumento convincente", "Un emotivo llamado emocional"] },
      { question: "Cuando viajas, prefieres:", options: ["Tener un itinerario detallado", "Explorar sin un plan fijo"] },
    ]
};

export const translations: Record<LanguageCode, Translation> = {
  en,
  es,
};
