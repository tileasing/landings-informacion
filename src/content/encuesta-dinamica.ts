// Encuestas dinámicas (/encuesta/[formId]).
// Las preguntas vienen del backend (GET /api/encuesta/{formId});
// aquí solo viven los ids publicados y los textos de los estados.

export const formIds = [
  "Q_APP_01",
  "Q_APP_02",
  "Q_APP_03",
  "Q_APP_04",
  "Q_APP_05",
  "Q_APP_06",
  "Q_APP_07",
  "Q_APP_08",
] as const;

export interface DynamicSurveyState {
  title: string;
  subtitle?: string;
}

export interface DynamicSurveyContent {
  meta: {
    title: string;
    description: string;
  };
  labels: {
    submitFallback: string;
    submitting: string;
    multiSelectHint: string;
    retry: string;
  };
  states: {
    thanks: DynamicSurveyState;
    alreadyAnswered: DynamicSurveyState;
    invalidLink: DynamicSurveyState;
    notFound: DynamicSurveyState;
    rateLimited: DynamicSurveyState;
    error: DynamicSurveyState;
  };
}

export const content: DynamicSurveyContent = {
  meta: {
    title: "Oautos — Encuesta",
    description: "Cuéntanos tu opinión",
  },
  labels: {
    submitFallback: "Enviar respuestas",
    submitting: "Enviando...",
    multiSelectHint: "Puedes elegir varias opciones",
    retry: "Reintentar",
  },
  states: {
    thanks: {
      title: "¡Gracias por tus respuestas!",
      subtitle: "Tu opinión nos ayuda a mejorar Oautos.",
    },
    alreadyAnswered: {
      title: "Ya respondiste esta encuesta. ¡Gracias!",
    },
    invalidLink: {
      title: "Este link ya no es válido.",
    },
    notFound: {
      title: "Esta encuesta no está disponible.",
    },
    rateLimited: {
      title: "Intenta de nuevo en unos minutos.",
    },
    error: {
      title: "Algo salió mal, intenta de nuevo.",
    },
  },
};
