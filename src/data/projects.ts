export type Category = "web" | "pagamentos" | "desktop" | "infra";

export type Project = {
  slug: string;
  name: string;
  category: Category;
  area: string;
  status: "Publicado" | "Em evolução" | "Em construção";
  summary: string;
  highlights: string[];
  stack: string[];
  image?: string;
  live?: string;
  repo?: string;
  privateRepo?: boolean;
  featured?: boolean;
};

export const categories: { id: Category | "todos"; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "web", label: "Web" },
  { id: "pagamentos", label: "Pagamentos" },
  { id: "desktop", label: "Desktop" },
  { id: "infra", label: "Infraestrutura" },
];

export const projects: Project[] = [
  {
    slug: "curriculospro",
    name: "CurrículosPRO",
    category: "pagamentos",
    area: "Educação & carreira",
    status: "Publicado",
    featured: true,
    summary:
      "Plataforma no ar para criar currículos profissionais. Criar e editar é grátis e sem conta; o PDF final é liberado via Pix.",
    highlights: [
      "10 modelos e 20 exemplos prontos por profissão",
      "Pagamento Pix pelo Mercado Pago com liberação automática por webhook",
      "Prévia com marca d'água e ajuste automático para caber em 1 página A4",
      "Importação de currículo existente e perfil profissional reutilizável",
    ],
    stack: ["Next.js", "TypeScript", "Mercado Pago", "Vercel"],
    image: "/projects/curriculospro.webp",
    live: "https://www.curriculospro.site",
    repo: "https://github.com/felipeandrade08/curriculospro",
  },
  {
    slug: "leve",
    name: "Leve",
    category: "web",
    area: "Saúde & bem-estar",
    status: "Publicado",
    summary:
      "App de alimentação e hábitos para emagrecer, manter ou ganhar massa. Instalável no celular, grátis, sem cadastro e funciona sem internet.",
    highlights: [
      "PWA com service worker: instala no celular e funciona offline",
      "Cardápios por objetivo, cerca de 80 opções de refeição, receitas e lista de compras automática",
      "Área de academia com 28 exercícios e boneco 3D em three.js",
      "Dados salvos só no aparelho, com backup por arquivo e modo família com vários perfis",
    ],
    stack: ["JavaScript", "PWA", "three.js", "Vercel"],
    image: "/projects/leve.webp",
    live: "https://leve-umber.vercel.app",
    repo: "https://github.com/felipeandrade08/leve",
  },
  {
    slug: "fincontrolpro",
    name: "FinControl Pro",
    category: "web",
    area: "Finanças",
    status: "Publicado",
    summary:
      "Controle financeiro pessoal instalável como app (PWA), com autenticação e dados na nuvem.",
    highlights: [
      "Receitas, despesas e lançamentos fixos mensais automáticos",
      "Orçamentos por categoria com comparação aos 3 meses anteriores",
      "Metas, investimentos e cartões com compras parceladas",
      "Relatórios com gráficos e exportação em PDF e Excel",
    ],
    stack: ["JavaScript", "Firebase", "Chart.js", "PWA"],
    image: "/projects/fincontrolpro.webp",
    repo: "https://github.com/felipeandrade08/Finan-as-",
  },
  {
    slug: "megahitsbrasil",
    name: "MegaHitsBrasil",
    category: "pagamentos",
    area: "Venda digital",
    status: "Publicado",
    summary:
      "Loja de produto digital com checkout pelo Stripe, entrega automática e recuperação da compra pelo cliente.",
    highlights: [
      "Checkout Stripe com confirmação do pagamento via webhook",
      "Pedidos salvos em PostgreSQL",
      "Área para recuperar a compra com sessão segura por cookie HttpOnly",
      "Download liberado só depois de validar o pedido pago",
    ],
    stack: ["JavaScript", "Stripe", "PostgreSQL", "Vercel Functions"],
    image: "/projects/megahitsbrasil.webp",
    repo: "https://github.com/felipeandrade08/megahitsbrasil",
  },
  {
    slug: "linhares-clothing",
    name: "Linhares Clothing",
    category: "web",
    area: "E-commerce",
    status: "Em evolução",
    summary:
      "Loja virtual de moda streetwear com identidade visual própria e gestão de produtos, estoque e fornecedores.",
    highlights: [
      "Vitrine e experiência de compra modernas",
      "Gestão de produtos, estoque e fornecedores",
      "Banco de dados serverless no Neon",
    ],
    stack: ["Next.js", "TypeScript", "Neon", "PostgreSQL"],
    image: "/projects/linharesclothing.webp",
    privateRepo: true,
  },
  {
    slug: "transpoli",
    name: "TransPoli",
    category: "desktop",
    area: "Desktop & simulação",
    status: "Em evolução",
    summary:
      "Aplicativo desktop de computador de bordo para Euro Truck Simulator 2, preparado para a telemetria do jogo.",
    highlights: [
      "Painel com velocidade, combustível, odômetro, viagem e tacógrafo",
      "Atualização automática pelo GitHub Releases com updater próprio",
      "Build e empacotamento automáticos no GitHub Actions",
    ],
    stack: ["C#", ".NET", "WPF", "GitHub Actions"],
    image: "/projects/transpoli.webp",
    repo: "https://github.com/felipeandrade08/TransPoli",
  },
  {
    slug: "lab-monitoramento",
    name: "Lab de Monitoramento",
    category: "infra",
    area: "Infraestrutura & observabilidade",
    status: "Em construção",
    summary:
      "Laboratório pessoal de monitoramento de infraestrutura e rede, com alertas e dashboards no estilo de um NOC.",
    highlights: [
      "Zabbix 7.0 LTS e PostgreSQL rodando em Docker",
      "Monitoramento de hosts por agente e de equipamentos por SNMP",
      "Alertas no Telegram e dashboard de NOC no Grafana",
      "Automação com a API do Zabbix em Python",
    ],
    stack: ["Linux", "Docker", "Zabbix", "Grafana", "Python"],
  },
];
