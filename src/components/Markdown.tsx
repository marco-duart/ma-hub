import { Fragment, type ReactNode } from "react";

// Mini leitor de Markdown só para os textos legais (src/legal/*.md): títulos "##" e "###", parágrafos, listas "- ",
// tabelas, **negrito**, `código` e os marcadores [DONO: ...] e [ADVOGADO: ...], que ficam destacados de propósito:
// são as decisões que o dono e o advogado ainda precisam tomar antes da publicação.

const INLINE = /\*\*(.+?)\*\*|`([^`]+)`|(\[(?:DONO|ADVOGADO)[^\]]*\])/g;

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    if (m[1] !== undefined) out.push(<strong key={at}>{inline(m[1])}</strong>);
    else if (m[2] !== undefined) out.push(<code key={at}>{m[2]}</code>);
    else out.push(<mark key={at} className="marker">{m[3]}</mark>);
    last = at + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const cells = (line: string): string[] => line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());

export function Markdown({ source }: { source: string }) {
  const lines = source.split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i]!;
    if (!line.trim()) { i++; continue; }
    if (line.startsWith("### ")) { blocks.push(<h3 key={i}>{inline(line.slice(4))}</h3>); i++; continue; }
    if (line.startsWith("## ")) { blocks.push(<h2 key={i}>{inline(line.slice(3))}</h2>); i++; continue; }
    if (line.startsWith("- ")) {
      const start = i;
      const items: string[] = [];
      while (i < lines.length && lines[i]!.startsWith("- ")) items.push(lines[i++]!.slice(2));
      blocks.push(<ul key={start}>{items.map((t, k) => (<li key={k}>{inline(t)}</li>))}</ul>);
      continue;
    }
    if (line.startsWith("|")) {
      const start = i;
      const rows: string[][] = [];
      while (i < lines.length && lines[i]!.startsWith("|")) rows.push(cells(lines[i++]!));
      const [head, , ...body] = rows;
      blocks.push(
        <div key={start} className="prose__table">
          <table>
            <thead><tr>{(head ?? []).map((c, k) => (<th key={k} scope="col">{inline(c)}</th>))}</tr></thead>
            <tbody>{body.map((r, k) => (<tr key={k}>{r.map((c, n) => (<td key={n}>{inline(c)}</td>))}</tr>))}</tbody>
          </table>
        </div>,
      );
      continue;
    }
    const start = i;
    const para: string[] = [];
    while (i < lines.length && lines[i]!.trim() && !/^(#{2,3} |- |\|)/.test(lines[i]!)) para.push(lines[i++]!);
    blocks.push(<p key={start}>{inline(para.join(" "))}</p>);
  }
  return <Fragment>{blocks}</Fragment>;
}
