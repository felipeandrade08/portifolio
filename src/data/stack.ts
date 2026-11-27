export type StackGroup = {
  title: string;
  description: string;
  items: string[];
  learning?: boolean;
};

export const stack: StackGroup[] = [
  {
    title: "Front-end",
    description: "Interfaces rápidas, responsivas e acessíveis.",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Back-end & APIs",
    description: "Regras de negócio, autenticação e integrações.",
    items: ["Node.js", "Python", "C# / .NET", "REST APIs", "Webhooks", "Mercado Pago", "Stripe"],
  },
  {
    title: "Dados",
    description: "Modelagem, consultas e análise.",
    items: ["SQL", "PostgreSQL", "MySQL", "Firebase", "Supabase", "Power BI"],
  },
  {
    title: "Infra & monitoramento",
    description: "Estudando agora: operar o que eu construo.",
    items: ["Linux", "Docker", "Redes", "Zabbix", "Grafana"],
    learning: true,
  },
];

export const tools = ["Git", "GitHub Actions", "Vercel", "VS Code"];
