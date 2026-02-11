export type Form = {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string;
  createdAt: string;
  responseCount: number;
  status: "published" | "draft" | "paused";
};

export const mockForms: Form[] = [
  {
    id: "form-1",
    title: "Encuesta de Satisfacción Ciudadana",
    description: "Ayúdanos a mejorar nuestros servicios respondiendo esta breve encuesta.",
    createdAt: "2024-05-10T10:00:00Z",
    responseCount: 1254,
    status: "published",
  },
  {
    id: "form-2",
    title: "Postulación a Fondos Concursables 2024",
    description: "Postula tu proyecto para obtener financiamiento.",
    createdAt: "2024-05-15T14:30:00Z",
    responseCount: 832,
    status: "published",
  },
  {
    id: "form-3",
    title: "Registro de Asistencia a Evento Aniversario",
    description: "Confirma tu asistencia a la celebración de nuestro aniversario.",
    createdAt: "2024-06-01T09:00:00Z",
    responseCount: 342,
    status: "published",
  },
  {
    id: "form-4",
    title: "Sondeo sobre Necesidades de Capacitación",
    description: "Queremos saber qué temas te interesan para futuras capacitaciones.",
    createdAt: "2024-06-20T11:00:00Z",
    responseCount: 0,
    status: "draft",
  },
  {
    id: "form-5",
    title: "Reporte de Incidencias en la Vía Pública",
    description: "Informa sobre problemas en calles, veredas o alumbrado público.",
    createdAt: "2024-06-25T16:45:00Z",
    responseCount: 78,
    status: "paused",
  },
  {
    id: "form-6",
    title: "Inscripción a Talleres Culturales Gratuitos",
    description: "Inscríbete a los talleres de arte, música y más.",
    createdAt: "2024-07-01T12:00:00Z",
    responseCount: 512,
    status: "published",
  },
];

export type Question = {
  id: string;
  type: "short-text" | "long-text" | "multiple-choice" | "checkboxes" | "select" | "likert-scale" | "rating";
  label: string;
  options?: string[];
  required?: boolean;
};

export const mockFormDetails: { [key: string]: Question[] } = {
  "form-1": [
    {
      id: "q1",
      type: "multiple-choice",
      label: "¿Cuál es su nivel de satisfacción con los servicios municipales?",
      options: ["Muy Satisfecho", "Satisfecho", "Neutral", "Insatisfecho", "Muy Insatisfecho"],
      required: true,
    },
    {
      id: "q2",
      type: "long-text",
      label: "¿Qué aspectos podríamos mejorar? (Opcional)",
    },
  ],
  "form-2": [],
  "form-3": [],
  "form-4": [],
  "form-5": [],
  "form-6": [],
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
