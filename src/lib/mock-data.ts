export type Form = {
  id: string;
  title: string;
  createdAt: string;
  responseCount: number;
  status: "published" | "draft";
};

export const mockForms: Form[] = [
  {
    id: "form-1",
    title: "Encuesta de Satisfacción Ciudadana",
    createdAt: "2024-05-10T10:00:00Z",
    responseCount: 1254,
    status: "published",
  },
  {
    id: "form-2",
    title: "Postulación a Fondos Concursables 2024",
    createdAt: "2024-05-15T14:30:00Z",
    responseCount: 832,
    status: "published",
  },
  {
    id: "form-3",
    title: "Registro de Asistencia a Evento Aniversario",
    createdAt: "2024-06-01T09:00:00Z",
    responseCount: 342,
    status: "published",
  },
  {
    id: "form-4",
    title: "Sondeo sobre Necesidades de Capacitación",
    createdAt: "2024-06-20T11:00:00Z",
    responseCount: 0,
    status: "draft",
  },
  {
    id: "form-5",
    title: "Reporte de Incidencias en la Vía Pública",
    createdAt: "2024-06-25T16:45:00Z",
    responseCount: 78,
    status: "published",
  },
  {
    id: "form-6",
    title: "Inscripción a Talleres Culturales Gratuitos",
    createdAt: "2024-07-01T12:00:00Z",
    responseCount: 512,
    status: "published",
  },
];

export type Question = {
  id: string;
  type: "short-text" | "long-text" | "multiple-choice" | "checkboxes" | "select";
  label: string;
  options?: string[];
};

export const mockFormDetails: { [key: string]: Question[] } = {
  "form-1": [
    {
      id: "q1",
      type: "multiple-choice",
      label: "¿Cuál es su nivel de satisfacción con los servicios municipales?",
      options: ["Muy Satisfecho", "Satisfecho", "Neutral", "Insatisfecho", "Muy Insatisfecho"],
    },
    {
      id: "q2",
      type: "long-text",
      label: "¿Qué aspectos podríamos mejorar? (Opcional)",
    },
  ],
};

export const mockResponses = {
  "form-1": {
    summary: {
      "q1": { "Muy Satisfecho": 300, "Satisfecho": 500, "Neutral": 254, "Insatisfecho": 150, "Muy Insatisfecho": 50 },
    },
    individual: [
      { id: 1, answers: { "q1": "Satisfecho", "q2": "Mejorar la iluminación en las plazas." } },
      { id: 2, answers: { "q1": "Muy Satisfecho", "q2": "" } },
      { id: 3, answers: { "q1": "Neutral", "q2": "Los tiempos de espera en oficinas son muy largos." } },
    ]
  }
}
