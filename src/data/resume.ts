export const resumeFiles = {
  pdf: "/curriculo/Felipe_Silva_Andrade_Curriculo.pdf",
  docx: "/curriculo/Felipe_Silva_Andrade_Curriculo.docx",
  preview: "/curriculo/preview.webp",
  updated: "dez. 2026",
} as const;

export type TimelineItem = {
  title: string;
  place: string;
  period: string;
  note?: string;
  current?: boolean;
};

export const timeline: Record<"formacao" | "experiencia" | "cursos", TimelineItem[]> = {
  formacao: [
    { title: "Análise e Desenvolvimento de Sistemas", place: "Estácio", period: "jan. 2026 – jul. 2028", note: "Graduação tecnológica em andamento.", current: true },
    { title: "Ensino Médio", place: "E.E. Vereador Antônio Comar", period: "Concluído" },
  ],
  experiencia: [
    { title: "Operador de Empilhadeira", place: "Citrosuco · Matão/SP", period: "jun. 2024 – atual", current: true },
    { title: "Operador de Empilhadeira", place: "RH Eventos (contrato Citrosuco) · Matão/SP", period: "jun. 2022 – jan. 2023 · ago. 2023 – mar. 2024" },
    { title: "Auxiliar de Depósito", place: "Supermercado Savegnago · Matão/SP", period: "jan. 2018 – dez. 2019" },
  ],
  cursos: [
    { title: "Inteligência Artificial", place: "Simplifica Treinamentos · 8 h", period: "fev. 2026" },
    { title: "Excel (2 módulos)", place: "Santander Open Academy · 8 h", period: "mar. 2026" },
    { title: "FluêncIA: Fundamentos da IA", place: "SENAI SP – Escola Online · 8 h", period: "ago. 2025" },
    { title: "Power BI do Básico ao Avançado", place: "Udemy · 10 h", period: "Concluído" },
    { title: "Operador de Empilhadeira", place: "SENAI Matão", period: "abr. 2022" },
  ],
};

export const tabs = [
  { id: "formacao", label: "Formação" },
  { id: "experiencia", label: "Experiência" },
  { id: "cursos", label: "Cursos" },
] as const;
