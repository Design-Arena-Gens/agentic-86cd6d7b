export interface NormativeReference {
  title: string;
  issuer: string;
  year: number;
  scope: string;
  applicability: string;
  link?: string;
}

export interface ReferenceSource {
  id: string;
  citation: string;
  url: string;
  relevance: string;
  validation: string;
  year: number;
}

export interface GradePlan {
  grade: string;
  proposito: string;
  estandares: string[];
  derechosBasicos: string[];
  orientaciones: string[];
  estrategias: string[];
  recursos: string[];
  actividades: string[];
  evaluacion: string[];
}

export interface LevelPlan {
  level: "Básica Primaria" | "Básica Secundaria" | "Media";
  descriptor: string;
  resultadosEsperados: string[];
  enfoqueDidactico: string[];
  normativaClave: string[];
  plans: GradePlan[];
}
