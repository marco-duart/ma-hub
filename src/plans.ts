// O que vem no gratuito, o que os planos de suporte liberam e o atendimento de cada nível, escrito para quem não é de tecnologia.
// Fonte das funções: maaxis-core-server/project.md §10.2 e db/seeds/001_plans.sql (chaves em `key`, só para conferência).
//
// Três níveis (decisão do dono, 10/12/2026): Gratuito, Suporte Essencial e Suporte Assistido. Os dois pagos são o mesmo plano
// `suporte-axis` no Core e liberam AS MESMAS funções nos apps; o que muda entre eles é o atendimento (SUPPORT_LEVELS, mesmo texto
// das peças de Instagram em painel-controle-server/materiais/divulgacao/instagram-suporte).
// Recebimentos (Pix pelo axis-pay, `dita.payments`, `mostra-ai.payments`, `payments.links`) ficam FORA do site até a Fase 5 estar no ar.
// Preços (decisão do dono, 23/12/2026, PROVISÓRIOS: podem mudar antes do lançamento): só o mensal é anunciado, em `price`. São os mesmos
// valores do seed de planos do painel (painel-controle-server/db/seeds/001_catalog.sql). Não invente outro valor (o anual não foi definido).
// Rasttro (decisão do dono, 29/12/2026): entra nos mesmos planos; o clube é uma empresa da conta Maaxis, nasce gratuito e não tem mais
// período de teste nem assinatura própria. Toda função nova nasce exclusiva dos planos de suporte.
// Atendimento presencial (mesma decisão de 23/12): só nas cidades de ON_SITE_CITIES; nas demais, remoto.

import type { SystemKey } from "./site.ts";

export interface PlanRow {
  /** Chave do direito no Core (só documentação). */
  key: string;
  /** Páginas de sistema em que a linha aparece. */
  apps: readonly SystemKey[];
  /** Aparece também no resumo da Home. */
  home?: boolean;
  /** O que a pessoa tem no gratuito; null quando o gratuito não inclui. */
  free: string | null;
  /** O que os planos de suporte (Essencial e Assistido) liberam ou aumentam nos apps; null quando já vem inteiro no gratuito. */
  paid: string | null;
}

export const PLAN_ROWS: readonly PlanRow[] = [
  { key: "catalog.max_products", apps: ["mostra-ai", "dita"], home: true, free: "Até 30 produtos no cardápio ou catálogo", paid: "Até 500 produtos" },
  { key: "catalog.max_categories", apps: ["mostra-ai", "dita"], free: "Até 15 categorias", paid: "Até 100 categorias" },
  { key: "catalog.stock", apps: ["mostra-ai", "dita"], free: null, paid: "Controle de estoque" },
  { key: "org.max_members", apps: ["dita", "mostra-ai", "profyla"], home: true, free: "Até 3 pessoas na sua equipe", paid: "Até 20 pessoas na equipe" },
  { key: "dita.ai_mode", apps: ["dita"], home: true, free: "Atendente no WhatsApp com a sua própria IA (você conecta a sua)", paid: "Atendente no WhatsApp com a IA da M.A. Axis, que resolve mais sozinha" },
  { key: "dita.max_messages_month", apps: ["dita"], free: "Até 500 mensagens de clientes por mês", paid: "Até 5.000 mensagens de clientes por mês" },
  { key: "dita.max_staff", apps: ["dita"], free: "1 atendente além do dono e dos administradores", paid: "Até 5 atendentes" },
  { key: "dita.reminders", apps: ["dita"], home: true, free: null, paid: "Lembretes de vencimento e de agendamento, cobrança de quem atrasou, cobranças que se repetem e contratos" },
  { key: "mostra-ai.max_locations", apps: ["mostra-ai"], free: "Até 10 locais (loja, feira, ponto de entrega)", paid: "Até 20 locais" },
  { key: "mostra-ai.max_tables", apps: ["mostra-ai"], home: true, free: "2 mesas com chamada de garçom, para conhecer", paid: "Mesas sem limite, com chamada de garçom e comanda digital" },
  { key: "mostra-ai.appointments", apps: ["mostra-ai"], home: true, free: "Agenda de serviços", paid: "Agenda de serviços" },
  { key: "profyla.max_open_processes", apps: ["profyla"], home: true, free: "1 processo seletivo aberto por vez", paid: "Até 10 processos seletivos abertos" },
  { key: "profyla.talent_pool", apps: ["profyla"], free: null, paid: "Buscar candidatos além dos que se inscreveram" },
  { key: "profyla.export", apps: ["profyla"], free: null, paid: "Exportar as candidaturas" },
  { key: "profyla.in_depth_disc", apps: ["profyla"], free: null, paid: "DISC aprofundado: pedir o teste ao candidato e receber o relatório completo" },
  { key: "rasttro.max_members", apps: ["rasttro"], home: true, free: "Até 20 integrantes no motoclube", paid: "Integrantes sem limite no motoclube" },
  { key: "rasttro", apps: ["rasttro"], free: "Cargos, prospects, reuniões com ata, eventos, comunicados, check-in e carteirinha digital", paid: null },
  { key: "rasttro.finance", apps: ["rasttro"], free: null, paid: "Financeiro do clube: mensalidades, lembretes automáticos e caixa por categoria" },
  { key: "rasttro.convoys", apps: ["rasttro"], free: null, paid: "Comboios com rota, paradas, papéis e ficha de emergência" },
  { key: "rasttro.chapters", apps: ["rasttro"], free: null, paid: "Regionais do clube" },
];

/** Linhas de um sistema (ou o resumo da Home, quando `system` não é informado). */
export function planRows(system?: SystemKey): readonly PlanRow[] {
  return system ? PLAN_ROWS.filter((r) => r.apps.includes(system)) : PLAN_ROWS.filter((r) => r.home);
}

/** Itens da coluna "no gratuito". */
export const freeItems = (rows: readonly PlanRow[]): string[] => rows.flatMap((r) => (r.free ? [r.free] : []));

/** O que os dois planos de suporte liberam nos apps. */
export const paidItems = (rows: readonly PlanRow[]): string[] => rows.flatMap((r) => (r.paid ? [r.paid] : []));

export type SupportLevelKey = "essencial" | "assistido";

export interface SupportLevel {
  key: SupportLevelKey;
  name: string;
  badge: string;
  tagline: string;
  lead: string;
  /** O atendimento que o nível inclui. */
  items: readonly string[];
  schedule: string;
  /** Mensalidade anunciada (provisória). */
  price: string;
}

/** Onde há atendimento presencial; nas demais cidades é remoto (WhatsApp ou videochamada). */
export const ON_SITE_CITIES = "Goiânia, Trindade, Aparecida de Goiânia e Senador Canedo";

export const SUPPORT_LEVELS: readonly SupportLevel[] = [
  {
    key: "essencial",
    name: "Suporte Essencial",
    badge: "Para crescer",
    tagline: "Deu dúvida? A gente te ajuda.",
    lead: "Para usar os aplicativos no dia a dia com tranquilidade, sem precisar entender de tecnologia.",
    items: [
      "Atendimento pelo WhatsApp",
      "Orientação no uso dos aplicativos",
      "Ajuda com catálogos, cardápios, cadastros e registros",
      "Orientação inicial automática, com atendente humano quando precisar",
      "Identificação e acompanhamento de problemas",
    ],
    schedule: "Atendimento em horário comercial, por ordem de chegada.",
    price: "R$ 29,90",
  },
  {
    key: "assistido",
    name: "Suporte Assistido",
    badge: "Mais completo",
    tagline: "Do seu lado, todo dia.",
    lead: "Acompanhamento mais próximo para quem usa os sistemas todos os dias e não pode ficar parado.",
    items: [
      "Tudo do Suporte Essencial",
      "Atendimento humano prioritário",
      "Ajustes de configuração feitos por nós, dentro da sua conta e com a sua permissão",
      "Auxílio em vendas, pedidos e estoque",
      "Recuperação e reprocessamento de operações, quando tecnicamente possível",
      "Ajuda para se adaptar aos recursos disponíveis",
      `Atendimento presencial em ${ON_SITE_CITIES}; nas demais cidades, remoto (WhatsApp ou videochamada)`,
    ],
    schedule: "Prioridade no atendimento em horário comercial.",
    price: "R$ 59,90",
  },
];

export const supportLevel = (key: SupportLevelKey): SupportLevel => {
  const level = SUPPORT_LEVELS.find((l) => l.key === key);
  if (!level) throw new Error(`Nível de suporte desconhecido: ${key}`);
  return level;
};

/** Implantação: vale para os dois níveis e é combinada na contratação. */
export const SETUP_NOTE = `Nos dois níveis, a implantação (configuração, cadastro dos produtos e treinamento da equipe) é combinada com você na contratação: com visita em ${ON_SITE_CITIES}; nas demais cidades, a distância.`;

/** Aviso mostrado junto dos planos. */
export const PLANS_NOTE = "Os limites que valem são sempre os que aparecem na sua conta. O Suporte Essencial e o Suporte Assistido liberam as mesmas funções nos apps, inclusive as novidades exclusivas: o que muda é o atendimento. Os valores são mensais e podem mudar; vale o informado antes da contratação.";
