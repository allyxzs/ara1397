// demo.ts — deterministic offline demo: 10 fictional snapshot records
// (.example domains, fixed reference date). Metadata only — no URL is
// ever fetched.
import { analisar } from "./arquivo.ts";
import type { Analise, SnapshotEntrada } from "./arquivo.ts";

export const DATA_REFERENCIA = "2026-12-17";
export type Lang = "en" | "pt" | "es";

const H = (c: string) => c.repeat(32); // fictional sha256-shaped hex (64 chars)

export const SNAPSHOTS_DEMO: SnapshotEntrada[] = [
  { id: "W01", url: "https://biblioteca.example/", captured_at: "2001-04-12T09:30:00Z", status: 200, hash: H("a1"), size_bytes: 18432, tags: ["library", "home"], title: "Biblioteca — home (2001)", mime: "text/html" },
  { id: "W02", url: "https://biblioteca.example/catalogo", captured_at: "2005-09-03T14:05:00Z", status: 200, hash: H("b2"), size_bytes: 42110, tags: ["library", "catalog"], title: "Catálogo", mime: "text/html" },
  { id: "W03", url: "https://biblioteca.example/catalogo/", captured_at: "2005-09-03T14:05:00Z", status: 200, hash: H("b2"), size_bytes: 42110, tags: ["library"], title: "Catálogo (copy)", mime: "text/html" },
  { id: "W04", url: "https://jornal.example/edicao-42", captured_at: "2010-01-20T08:00:00Z", status: 200, hash: "0123456789abcdef0123456789abcdef", size_bytes: 96500, tags: ["news"], title: "Edição 42", mime: "text/html" },
  { id: "W05", url: "https://jornal.example/edicao-43", captured_at: "2010-01-27T08:00:00Z", status: 404, hash: H("c3"), size_bytes: 1204, tags: ["news"], title: "Not found", mime: "text/html" },
  { id: "W06", url: "https://museu.example/colecao/fotos", captured_at: "2015-06-15T11:45:00Z", status: 200, hash: H("d4"), size_bytes: 2480000, tags: ["museum", "photos", "collection"], title: "Coleção de fotos", mime: "text/html" },
  { id: "W07", url: "https://museu.example/colecao/mapas", captured_at: "2019-11-02T16:20:00Z", status: 301, hash: H("e5"), size_bytes: 512, tags: ["museum", "maps"], title: "Moved", mime: "text/html" },
  { id: "W08", url: "https://radio.example/programacao", captured_at: "2022-03-08T07:15:00Z", status: 200, hash: "not-a-real-hash", size_bytes: 33750, tags: [], title: "Programação" },
  { id: "W09", url: "https://observatorio.example/boletim", captured_at: "20260101060000", status: 200, hash: H("f6"), size_bytes: 58200, tags: ["science", "bulletin"], title: "Boletim 2026", mime: "application/pdf" },
  { id: "W10", url: "https://observatorio.example/boletim-antigo", captured_at: "1998-12-01T00:00:00Z", status: 503, size_bytes: 0, tags: ["science"] },
];

export function executarDemo(): Analise {
  return analisar(SNAPSHOTS_DEMO, DATA_REFERENCIA);
}

const TEXTOS: Record<Lang, Record<string, string>> = {
  en: {
    title: "Internet Memory Archive", demo: "demo (fictional snapshot metadata)",
    snapshots: "Snapshots", unique: "unique URLs", domains: "domains", stored: "stored",
    avgScore: "Average preservation score", completeness: "metadata completeness",
    bands: "Bands", drawers: "Snapshot drawers (score / completeness / status)",
    coverage: "Coverage by year", problems: "Problems", actions: "Retention / correction actions",
    best: "Best preserved", weakest: "Weakest", recommendations: "Recommendations",
    note: "Note: metadata you supply only (fictional in the demo) — this agent\nnever fetches a URL and does not replace a real web archive.",
  },
  pt: {
    title: "Arquivo de Memória da Internet", demo: "demo (metadados fictícios de snapshots)",
    snapshots: "Snapshots", unique: "URLs únicas", domains: "domínios", stored: "armazenado",
    avgScore: "Score médio de preservação", completeness: "completude dos metadados",
    bands: "Faixas", drawers: "Gavetas de snapshots (score / completude / status)",
    coverage: "Cobertura por ano", problems: "Problemas", actions: "Ações de retenção / correção",
    best: "Melhor preservado", weakest: "Mais frágil", recommendations: "Recomendações",
    note: "Nota: só metadados que você fornece (fictícios na demo) — este agente\nnunca busca uma URL e não substitui um arquivo web de verdade.",
  },
  es: {
    title: "Archivo de Memoria de Internet", demo: "demo (metadatos ficticios de capturas)",
    snapshots: "Capturas", unique: "URL únicas", domains: "dominios", stored: "almacenado",
    avgScore: "Puntuación media de preservación", completeness: "completitud de metadatos",
    bands: "Bandas", drawers: "Cajones de capturas (puntuación / completitud / estado)",
    coverage: "Cobertura por año", problems: "Problemas", actions: "Acciones de retención / corrección",
    best: "Mejor preservada", weakest: "Más frágil", recommendations: "Recomendaciones",
    note: "Nota: solo metadatos que tú aportas (ficticios en la demo) — este agente\nnunca busca una URL y no sustituye un archivo web real.",
  },
};

export function relatorio(a: Analise = executarDemo(), lang: Lang = "en", titulo?: string): string {
  const t = TEXTOS[lang] ?? TEXTOS.en;
  const s = a.summary;
  const kb = (n: number) => n >= 1_000_000 ? `${(n / 1_000_000).toFixed(2)} MB` : `${(n / 1000).toFixed(1)} kB`;
  const lines = [
    `ARA 1397 ${t.title} — ${titulo ?? t.demo} (${s.referenceDate})`,
    `${t.snapshots}: ${s.snapshotCount} · ${t.unique}: ${s.uniqueUrls} · ${t.domains}: ${s.domainCount} · ${t.stored}: ${kb(s.totalBytes)}`,
    `${t.avgScore}: ${s.averageScore}/100 · ${t.completeness}: ${s.averageCompleteness}%`,
    `${t.bands}: preserved ${s.bands.preserved} · watch ${s.bands.watch} · at_risk ${s.bands.at_risk} · critical ${s.bands.critical}`,
    "",
    `${t.drawers}:`,
    ...a.snapshots.map((x) =>
      `  ${x.id.padEnd(4)} ${String(x.year ?? "????")} ${x.domain.padEnd(24)} score ${String(x.preservationScore).padStart(6)}  ${String(x.completeness).padStart(5)}%  HTTP ${x.status ?? "—"}  ${x.band}${x.duplicate ? "  [duplicate]" : ""}`),
    "",
    `${t.coverage}: ${a.coverageByYear.map((c) => `${c.year}:${c.snapshots}`).join("  ")}` +
      (s.missingYears.length ? `  (gaps: ${s.missingYears.join(", ")})` : ""),
    "",
    `${t.problems}: ${a.problems.length}`,
    ...a.problems.map((p) => `  [${p.severity}] ${p.snapshotId} ${p.code} — ${p.detail}`),
    "",
    `${t.actions}: ${a.actions.length}`,
    ...a.actions.slice(0, 12).map((x) => `  [${x.priority}] ${x.snapshotId} ${x.code} — ${x.detail}`),
    "",
    `${t.best}: ${s.bestSnapshotId} · ${t.weakest}: ${s.weakestSnapshotId}`,
    `${t.recommendations}: ${s.recommendations.join(", ")}`,
    t.note,
  ];
  return lines.join("\n") + "\n";
}
