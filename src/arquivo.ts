// arquivo.ts — preservation core of ARA 1397 Internet Memory Archive
// (Arquivo de Memória da Internet).
//
// It reasons ONLY over snapshot metadata the user supplies locally:
// url, captured_at, status, hash, size and tags (plus optional title
// and mime). It never fetches a URL: domains and years come from
// parsing the strings you give it. No network, no account, no cloud.

export class ErroArquivo extends Error {}

export interface SnapshotEntrada {
  id?: string;
  url: string;
  captured_at?: string;
  capturedAt?: string;
  status?: number | string;
  hash?: string;
  size_bytes?: number;
  sizeBytes?: number;
  tags?: string[];
  title?: string;
  mime?: string;
  content_type?: string;
}

export type Faixa = "preserved" | "watch" | "at_risk" | "critical";
export type Severidade = "critical" | "high" | "medium" | "low";

export interface Problema {
  snapshotId: string;
  code: string;
  severity: Severidade;
  detail: string;
}

export interface SnapshotAnalisado {
  id: string;
  url: string;
  domain: string;
  year: number | null;
  capturedAt: string;
  status: number | null;
  statusClass: string;
  hash: string;
  hashAlgorithm: "sha256" | "sha1" | "md5" | "unknown" | "missing";
  sizeBytes: number;
  tags: string[];
  title: string;
  mime: string;
  completeness: number; // 0–100, share of expected metadata present+valid
  preservationScore: number; // 0–100
  band: Faixa;
  duplicate: boolean;
  issues: string[];
}

export interface Acao {
  snapshotId: string;
  code: string;
  priority: Severidade;
  detail: string;
}

export interface Analise {
  summary: {
    referenceDate: string;
    snapshotCount: number;
    uniqueUrls: number;
    domainCount: number;
    totalBytes: number;
    averageScore: number;
    averageCompleteness: number;
    bands: Record<Faixa, number>;
    duplicateGroups: number;
    duplicateSnapshots: number;
    invalidSnapshots: number;
    oldestYear: number | null;
    newestYear: number | null;
    missingYears: number[];
    bestSnapshotId: string;
    weakestSnapshotId: string;
    recommendations: string[];
  };
  snapshots: SnapshotAnalisado[];
  coverageByDomain: { domain: string; snapshots: number; years: number[]; bytes: number; averageScore: number }[];
  coverageByYear: { year: number; snapshots: number; domains: number }[];
  coverageByStatus: { statusClass: string; snapshots: number }[];
  coverageByTag: { tag: string; snapshots: number }[];
  duplicates: { url: string; hash: string; ids: string[] }[];
  problems: Problema[];
  actions: Acao[];
}

const round2 = (v: number) => Math.round(v * 100) / 100;
const clamp = (v: number, lo = 0, hi = 100) => Math.min(hi, Math.max(lo, v));

/** Normalize a URL string for duplicate detection — string parsing only. */
export function normalizarUrl(raw: string): string {
  const s = String(raw ?? "").trim();
  try {
    const u = new URL(s);
    u.hash = "";
    u.hostname = u.hostname.toLowerCase();
    if (u.pathname.length > 1 && u.pathname.endsWith("/")) u.pathname = u.pathname.slice(0, -1);
    return u.toString().replace(/\/$/, u.pathname === "/" ? "/" : "");
  } catch {
    return s.toLowerCase().replace(/#.*$/, "").replace(/\/$/, "");
  }
}

export function dominioDe(raw: string): string {
  try {
    return new URL(String(raw).trim()).hostname.toLowerCase() || "(unknown)";
  } catch {
    return "(unknown)";
  }
}

export function algoritmoHash(hash: string): SnapshotAnalisado["hashAlgorithm"] {
  const h = String(hash ?? "").trim().toLowerCase().replace(/^sha(256|1):|^md5:/, "");
  if (!h) return "missing";
  if (!/^[0-9a-f]+$/.test(h)) return "unknown";
  if (h.length === 64) return "sha256";
  if (h.length === 40) return "sha1";
  if (h.length === 32) return "md5";
  return "unknown";
}

export function hashValido(hash: string): boolean {
  const a = algoritmoHash(hash);
  return a === "sha256" || a === "sha1" || a === "md5";
}

function parseData(s: string): Date | null {
  if (!s) return null;
  // Accept YYYY-MM-DD, full ISO, and compact web-archive stamps YYYYMMDDHHMMSS.
  const compact = /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})$/.exec(s.trim());
  const iso = compact
    ? `${compact[1]}-${compact[2]}-${compact[3]}T${compact[4]}:${compact[5]}:${compact[6]}Z`
    : s.trim();
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d;
}

function faixa(score: number): Faixa {
  return score >= 85 ? "preserved" : score >= 65 ? "watch" : score >= 40 ? "at_risk" : "critical";
}

const CAMPOS_ESPERADOS = 8; // url, captured_at, status, hash, size, tags, title, mime

export function analisar(entrada: unknown, dataReferencia = "2026-12-17"): Analise {
  const lista: unknown = Array.isArray(entrada)
    ? entrada
    : (entrada as { snapshots?: unknown })?.snapshots;
  if (!Array.isArray(lista) || lista.length === 0)
    throw new ErroArquivo("expected a non-empty array of snapshots, or {\"snapshots\":[...]}");
  if (lista.length > 5000) throw new ErroArquivo("too many snapshots (max 5000)");
  const ref = parseData(dataReferencia);
  if (!ref) throw new ErroArquivo(`invalid reference date: ${dataReferencia}`);

  const problems: Problema[] = [];
  const actions: Acao[] = [];
  const snapshots: SnapshotAnalisado[] = lista.map((raw, i) => {
    if (typeof raw !== "object" || raw === null)
      throw new ErroArquivo(`snapshot #${i + 1} must be an object`);
    const s = raw as SnapshotEntrada;
    const id = String(s.id ?? `S${i + 1}`);
    const url = String(s.url ?? "").trim();
    const capturedAt = String(s.captured_at ?? s.capturedAt ?? "").trim();
    const hash = String(s.hash ?? "").trim().toLowerCase();
    const sizeBytes = Number(s.size_bytes ?? s.sizeBytes ?? NaN);
    const tags = Array.isArray(s.tags)
      ? [...new Set(s.tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean))]
      : [];
    const title = String(s.title ?? "").trim();
    const mime = String(s.mime ?? s.content_type ?? "").trim().toLowerCase();
    const statusNum = s.status === undefined || s.status === null || s.status === ""
      ? null : Number(s.status);
    const issues: string[] = [];
    const issue = (code: string, severity: Severidade, detail: string) => {
      issues.push(code);
      problems.push({ snapshotId: id, code, severity, detail });
    };
    const action = (code: string, priority: Severidade, detail: string) =>
      actions.push({ snapshotId: id, code, priority, detail });

    // --- validation (strings only; nothing is ever fetched) ---
    let urlOk = false;
    try {
      const u = new URL(url);
      urlOk = u.protocol === "http:" || u.protocol === "https:";
      if (!urlOk) issue("invalid_url", "critical", `url scheme must be http/https: ${url || "(empty)"}`);
    } catch {
      issue("invalid_url", "critical", `url is not parseable: ${url || "(empty)"}`);
    }
    if (!urlOk) action("fix_url", "critical", "Correct the URL string; it cannot be archived as written.");

    const when = parseData(capturedAt);
    let dateOk = false;
    if (!capturedAt) issue("missing_date", "high", "captured_at is missing");
    else if (!when) issue("invalid_date", "high", `captured_at is not a valid date: ${capturedAt}`);
    else if (when.getTime() > ref.getTime())
      issue("future_date", "medium", `captured_at ${capturedAt} is after the reference date ${dataReferencia}`);
    else dateOk = true;
    if (!dateOk) action("fix_date", "high", "Record the real capture date (ISO or YYYYMMDDHHMMSS).");

    const statusOk = statusNum !== null && Number.isInteger(statusNum) && statusNum >= 100 && statusNum <= 599;
    if (statusNum === null) issue("missing_status", "medium", "HTTP status is missing");
    else if (!statusOk) issue("invalid_status", "high", `status must be an integer 100–599, got ${String(s.status)}`);
    else if (statusNum >= 400) {
      issue("error_status", statusNum >= 500 ? "high" : "medium",
        `capture returned HTTP ${statusNum}; the preserved body may be an error page`);
      action("recapture", statusNum >= 500 ? "high" : "medium",
        "Keep this record for provenance, but recapture the page when it answers again.");
    } else if (statusNum >= 300) {
      issue("redirect_status", "low", `capture is a redirect (HTTP ${statusNum}); archive the target too`);
      action("archive_redirect_target", "low", "Add a snapshot of the redirect target URL.");
    }

    const algo = algoritmoHash(hash);
    if (algo === "missing") {
      issue("missing_hash", "high", "no content hash recorded; integrity cannot be verified");
      action("compute_hash", "high", "Compute a SHA-256 of the stored capture and record it.");
    } else if (algo === "unknown") {
      issue("invalid_hash", "high", `hash is not md5/sha1/sha256 hex: ${hash.slice(0, 24)}…`);
      action("compute_hash", "high", "Recompute the hash (SHA-256 preferred) from the stored capture.");
    } else if (algo === "md5") {
      issue("weak_hash", "low", "MD5 is collision-weak; keep it, but add SHA-256");
      action("upgrade_hash", "low", "Add a SHA-256 alongside the legacy MD5.");
    }

    const sizeOk = Number.isFinite(sizeBytes) && sizeBytes > 0;
    if (!Number.isFinite(sizeBytes)) issue("missing_size", "medium", "size_bytes is missing");
    else if (!sizeOk) issue("invalid_size", "medium", `size_bytes must be > 0, got ${sizeBytes}`);
    if (!sizeOk) action("record_size", "medium", "Record the stored capture size in bytes.");

    if (tags.length === 0) {
      issue("missing_tags", "low", "no tags; the snapshot will be hard to find later");
      action("add_tags", "low", "Tag the snapshot (topic, collection, language).");
    }
    if (!title) action("add_title", "low", "Record the page title as captured.");
    if (!mime) action("add_mime", "low", "Record the content type (e.g. text/html).");

    // --- completeness & preservation score (explainable, sums to 100) ---
    const present = [urlOk, dateOk, statusOk, hashValido(hash), sizeOk,
      tags.length > 0, Boolean(title), Boolean(mime)].filter(Boolean).length;
    const completeness = round2((present / CAMPOS_ESPERADOS) * 100);

    let score = 0;
    score += completeness * 0.35;                                   // metadata completeness
    score += algo === "sha256" ? 25 : algo === "sha1" ? 18 : algo === "md5" ? 10 : 0; // integrity
    score += statusOk ? (statusNum! < 300 ? 20 : statusNum! < 400 ? 10 : 0) : 0;      // capture success
    score += sizeOk ? 10 : 0;                                       // body actually stored
    score += tags.length >= 2 ? 10 : tags.length === 1 ? 6 : 0;     // findability
    const preservationScore = round2(clamp(score));

    return {
      id, url, domain: dominioDe(url),
      year: when ? when.getUTCFullYear() : null,
      capturedAt, status: statusOk ? statusNum : null,
      statusClass: statusOk ? `${Math.floor(statusNum! / 100)}xx` : "unknown",
      hash, hashAlgorithm: algo,
      sizeBytes: sizeOk ? Math.round(sizeBytes) : 0,
      tags, title, mime, completeness, preservationScore,
      band: faixa(preservationScore), duplicate: false, issues,
    };
  });

  // --- duplicates: same normalized url + same hash ---
  const grupos = new Map<string, SnapshotAnalisado[]>();
  for (const s of snapshots) {
    if (!s.hash) continue;
    const key = `${normalizarUrl(s.url)}|${s.hash}`;
    grupos.set(key, [...(grupos.get(key) ?? []), s]);
  }
  const duplicates: Analise["duplicates"] = [];
  for (const group of grupos.values()) {
    if (group.length < 2) continue;
    for (const s of group) {
      s.duplicate = true;
      if (!s.issues.includes("duplicate")) s.issues.push("duplicate");
    }
    duplicates.push({ url: normalizarUrl(group[0].url), hash: group[0].hash, ids: group.map((g) => g.id) });
    problems.push({
      snapshotId: group.map((g) => g.id).join("+"), code: "duplicate", severity: "medium",
      detail: `${group.length} snapshots share url+hash (${normalizarUrl(group[0].url)})`,
    });
    for (const extra of group.slice(1))
      actions.push({
        snapshotId: extra.id, code: "dedupe", priority: "medium",
        detail: `Same url+hash as ${group[0].id}: keep one body, keep both provenance records.`,
      });
  }
  duplicates.sort((a, b) => a.url.localeCompare(b.url));

  // --- coverage ---
  const byDomain = new Map<string, SnapshotAnalisado[]>();
  const byYear = new Map<number, SnapshotAnalisado[]>();
  const byStatus = new Map<string, number>();
  const byTag = new Map<string, number>();
  for (const s of snapshots) {
    byDomain.set(s.domain, [...(byDomain.get(s.domain) ?? []), s]);
    if (s.year !== null) byYear.set(s.year, [...(byYear.get(s.year) ?? []), s]);
    byStatus.set(s.statusClass, (byStatus.get(s.statusClass) ?? 0) + 1);
    for (const t of s.tags) byTag.set(t, (byTag.get(t) ?? 0) + 1);
  }
  const coverageByDomain = [...byDomain.entries()]
    .map(([domain, g]) => ({
      domain, snapshots: g.length,
      years: [...new Set(g.map((x) => x.year).filter((y): y is number => y !== null))].sort((a, b) => a - b),
      bytes: g.reduce((a, x) => a + x.sizeBytes, 0),
      averageScore: round2(g.reduce((a, x) => a + x.preservationScore, 0) / g.length),
    }))
    .sort((a, b) => b.snapshots - a.snapshots || a.domain.localeCompare(b.domain));
  const coverageByYear = [...byYear.entries()]
    .map(([year, g]) => ({ year, snapshots: g.length, domains: new Set(g.map((x) => x.domain)).size }))
    .sort((a, b) => a.year - b.year);
  const coverageByStatus = [...byStatus.entries()]
    .map(([statusClass, n]) => ({ statusClass, snapshots: n }))
    .sort((a, b) => a.statusClass.localeCompare(b.statusClass));
  const coverageByTag = [...byTag.entries()]
    .map(([tag, n]) => ({ tag, snapshots: n }))
    .sort((a, b) => b.snapshots - a.snapshots || a.tag.localeCompare(b.tag));

  const years = coverageByYear.map((c) => c.year);
  const oldestYear = years.length ? Math.min(...years) : null;
  const newestYear = years.length ? Math.max(...years) : null;
  const missingYears: number[] = [];
  if (oldestYear !== null && newestYear !== null)
    for (let y = oldestYear; y <= newestYear; y++) if (!byYear.has(y)) missingYears.push(y);

  const bands: Record<Faixa, number> = { preserved: 0, watch: 0, at_risk: 0, critical: 0 };
  for (const s of snapshots) bands[s.band]++;
  const sorted = [...snapshots].sort((a, b) => b.preservationScore - a.preservationScore || a.id.localeCompare(b.id));

  const recommendations: string[] = [];
  if (problems.some((p) => p.severity === "critical" || p.severity === "high")) recommendations.push("fix_critical");
  if (duplicates.length) recommendations.push("dedupe");
  if (snapshots.some((s) => s.status !== null && s.status >= 400)) recommendations.push("recapture_errors");
  if (snapshots.some((s) => !hashValido(s.hash))) recommendations.push("hash_everything");
  if (missingYears.length) recommendations.push("fill_year_gaps");
  if (snapshots.some((s) => s.tags.length === 0)) recommendations.push("tag_untagged");
  if (!recommendations.length) recommendations.push("routine");
  else recommendations.push("verify_copies");

  const sevRank: Record<Severidade, number> = { critical: 0, high: 1, medium: 2, low: 3 };
  problems.sort((a, b) => sevRank[a.severity] - sevRank[b.severity] || a.snapshotId.localeCompare(b.snapshotId));
  actions.sort((a, b) => sevRank[a.priority] - sevRank[b.priority] || a.snapshotId.localeCompare(b.snapshotId));

  return {
    summary: {
      referenceDate: dataReferencia,
      snapshotCount: snapshots.length,
      uniqueUrls: new Set(snapshots.map((s) => normalizarUrl(s.url))).size,
      domainCount: byDomain.size,
      totalBytes: snapshots.reduce((a, s) => a + s.sizeBytes, 0),
      averageScore: round2(snapshots.reduce((a, s) => a + s.preservationScore, 0) / snapshots.length),
      averageCompleteness: round2(snapshots.reduce((a, s) => a + s.completeness, 0) / snapshots.length),
      bands,
      duplicateGroups: duplicates.length,
      duplicateSnapshots: snapshots.filter((s) => s.duplicate).length,
      invalidSnapshots: snapshots.filter((s) => s.issues.some((c) =>
        ["invalid_url", "invalid_date", "invalid_status", "invalid_hash", "invalid_size"].includes(c))).length,
      oldestYear, newestYear, missingYears,
      bestSnapshotId: sorted[0].id,
      weakestSnapshotId: sorted[sorted.length - 1].id,
      recommendations,
    },
    snapshots, coverageByDomain, coverageByYear, coverageByStatus, coverageByTag,
    duplicates, problems, actions,
  };
}
