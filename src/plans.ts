// O que vem no gratuito e o que o Suporte Axis libera, escrito para quem não é de tecnologia.
// Fonte: maaxis-core-server/project.md §10.2 e db/seeds/001_plans.sql (chaves em `key`, só para conferência).
//
// [DONO] Os números e a divisão entre os planos são PROVISÓRIOS: a matriz ainda é decisão do dono (project.md §22, item 1).
// Quando ela mudar, é só editar este arquivo: a Home e as páginas dos sistemas se atualizam sozinhas.
// Recebimentos (Pix pelo axis-pay, `dita.payments`, `mostra-ai.payments`, `payments.links`) ficam FORA do site até a Fase 5 estar no ar.
// O preço do Suporte Axis também é decisão do dono (§22, item 2): o site mostra "consulte" e leva ao WhatsApp. Não invente valor.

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
  /** O que o Suporte Axis libera ou aumenta. */
  paid: string;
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
  { key: "support.maaxis_access", apps: ["dita", "mostra-ai", "profyla"], home: true, free: null, paid: "A M.A. Axis implanta e ajuda a conectar o seu negócio, dentro da sua conta, com a sua permissão e por tempo limitado" },
  { key: "support.priority", apps: ["dita", "mostra-ai", "profyla"], home: true, free: null, paid: "Atendimento prioritário pelo WhatsApp" },
];

/** Linhas de um sistema (ou o resumo da Home, quando `system` não é informado). */
export function planRows(system?: SystemKey): readonly PlanRow[] {
  return system ? PLAN_ROWS.filter((r) => r.apps.includes(system)) : PLAN_ROWS.filter((r) => r.home);
}

/** Itens da coluna "no gratuito". */
export const freeItems = (rows: readonly PlanRow[]): string[] => rows.flatMap((r) => (r.free ? [r.free] : []));

/** Itens da coluna "Suporte Axis". */
export const paidItems = (rows: readonly PlanRow[]): string[] => rows.map((r) => r.paid);

/** Aviso mostrado junto das duas colunas enquanto a matriz não é confirmada pelo dono. */
export const PLANS_NOTE = "Limites de partida, ainda em ajuste: valem os que aparecerem na sua conta. O valor do Suporte Axis depende do tamanho do seu negócio, é só consultar.";
