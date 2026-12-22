import type { L10n } from "../lib/i18n";

export interface Experiencia {
  periodo: L10n;
  detalhe: L10n;
  cargo: L10n;
  texto: L10n;
}

export const experiencia: Experiencia[] = [
  {
    periodo: { pt: "02/2026 — 11/2026", en: "02/2026 — 11/2026" },
    detalhe: { pt: "Nortec Sistemas · PJ", en: "Nortec Sistemas · contract" },
    cargo: {
      pt: "Desenvolvedor Web (PJ) — Nortec Sistemas",
      en: "Web Developer (contract) — Nortec Sistemas",
    },
    texto: {
      pt: "Criação e manutenção de aplicações web e mobile, no front-end e no back-end. Integração de APIs, autenticação e gerenciamento de requisições. Modelagem de dados e SQL em PostgreSQL, com migrations e uma migração de MongoDB para PostgreSQL/Supabase. Integrações de e-mail, WhatsApp, geração de PDF e um assistente com a API da Claude. Responsável pela base de conhecimento (RAG) da IA que atendia clientes pelo WhatsApp e dentro do sistema. Manutenção do repositório GitHub da empresa e pipelines de CI/CD.",
      en: "Building and maintaining web and mobile apps, front-end and back-end. API integration, authentication and request handling. Data modeling and SQL on PostgreSQL, with migrations and a MongoDB-to-PostgreSQL/Supabase migration. Email, WhatsApp and PDF-generation integrations, plus an assistant built on the Claude API. Owned the knowledge base (RAG) behind the AI that answered customers on WhatsApp and inside the product. Maintenance of the company's GitHub repository and CI/CD pipelines.",
    },
  },
  {
    periodo: { pt: "2022 — hoje", en: "2022 — present" },
    detalhe: { pt: "Freelancer", en: "Freelance" },
    cargo: {
      pt: "Desenvolvedor Full Stack — Freelancer",
      en: "Full-Stack Developer — Freelance",
    },
    texto: {
      pt: "Sistemas web sob medida com Node.js, Express e React, APIs REST e autenticação JWT. Inclui o sistema de ordens de serviço feito em parceria para uma empresa de manutenção, com geração de PDF e avisos por WhatsApp e e-mail. Deploy em Render e Vercel.",
      en: "Custom web systems with Node.js, Express and React, REST APIs and JWT authentication. Includes the service-order system built in partnership for a maintenance company, with PDF generation and WhatsApp and email notifications. Deploys on Render and Vercel.",
    },
  },
];
