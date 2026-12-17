import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, algoritmoHash, hashValido, normalizarUrl, dominioDe, ErroArquivo } from "../src/arquivo.ts";
import { executarDemo, relatorio, SNAPSHOTS_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const SHA = "a1".repeat(32);

test("demo is deterministic, fictional and internally consistent", () => {
  const a = executarDemo();
  assert.deepEqual(executarDemo(), a);
  assert.equal(a.summary.snapshotCount, 10);
  assert.equal(a.summary.referenceDate, "2026-12-17");
  assert.ok(SNAPSHOTS_DEMO.every((s) => s.url.includes(".example")));
  assert.equal(a.summary.oldestYear, 1998);
  assert.equal(a.summary.newestYear, 2026);
  assert.ok(a.summary.missingYears.includes(1999));
  assert.ok(a.summary.averageScore > 0 && a.summary.averageScore < 100);
});

test("hash validation recognises md5/sha1/sha256 and rejects junk", () => {
  assert.equal(algoritmoHash(SHA), "sha256");
  assert.equal(algoritmoHash("b".repeat(40)), "sha1");
  assert.equal(algoritmoHash("c".repeat(32)), "md5");
  assert.equal(algoritmoHash("not-a-hash"), "unknown");
  assert.equal(algoritmoHash(""), "missing");
  assert.ok(hashValido(SHA) && !hashValido("zz"));
});

test("url normalisation and domain parsing are string-only", () => {
  assert.equal(normalizarUrl("HTTPS://Biblioteca.Example/catalogo/#top"),
    normalizarUrl("https://biblioteca.example/catalogo"));
  assert.equal(dominioDe("https://museu.example/fotos"), "museu.example");
  assert.equal(dominioDe("not a url"), "(unknown)");
});

test("duplicate url+hash group is detected in the demo", () => {
  const a = executarDemo();
  assert.equal(a.summary.duplicateGroups, 1);
  assert.deepEqual(a.duplicates[0].ids, ["W02", "W03"]);
  assert.ok(a.actions.some((x) => x.code === "dedupe" && x.snapshotId === "W03"));
});

test("error status, weak hash and missing metadata become problems/actions", () => {
  const a = executarDemo();
  const codes = a.problems.map((p) => p.code);
  for (const c of ["error_status", "weak_hash", "invalid_hash", "missing_hash",
    "missing_tags", "redirect_status", "duplicate"])
    assert.ok(codes.includes(c), `missing problem ${c}`);
  assert.ok(a.actions.some((x) => x.code === "recapture"));
  assert.ok(a.actions.some((x) => x.code === "compute_hash"));
  const w10 = a.snapshots.find((s) => s.id === "W10")!;
  assert.equal(w10.band, "critical");
  const w01 = a.snapshots.find((s) => s.id === "W01")!;
  assert.equal(w01.band, "preserved");
  assert.equal(w01.completeness, 100);
});

test("coverage by domain/year/status/tag adds up", () => {
  const a = executarDemo();
  const sum = (xs: { snapshots: number }[]) => xs.reduce((n, x) => n + x.snapshots, 0);
  assert.equal(sum(a.coverageByDomain), 10);
  assert.equal(sum(a.coverageByYear), 10);
  assert.equal(sum(a.coverageByStatus), 10);
  assert.ok(a.coverageByTag.some((t) => t.tag === "library" && t.snapshots === 3));
  assert.equal(a.summary.domainCount, 5);
});

test("compact web-archive timestamp and future date handling", () => {
  const a = analisar([{ url: "https://x.example/", captured_at: "20260101060000",
    status: 200, hash: SHA, size_bytes: 10, tags: ["a", "b"], title: "X", mime: "text/html" }]);
  assert.equal(a.snapshots[0].year, 2026);
  assert.equal(a.snapshots[0].preservationScore, 100);
  const future = analisar([{ url: "https://x.example/", captured_at: "2030-01-01",
    status: 200, hash: SHA, size_bytes: 10, tags: ["a"] }]);
  assert.ok(future.problems.some((p) => p.code === "future_date"));
});

test("invalid inputs throw ErroArquivo", () => {
  assert.throws(() => analisar([]), ErroArquivo);
  assert.throws(() => analisar({ snapshots: "nope" }), ErroArquivo);
  assert.throws(() => analisar([42]), ErroArquivo);
});

test("report speaks en/pt/es and chart is deterministic SVG", () => {
  assert.ok(relatorio(executarDemo(), "en").includes("Internet Memory Archive"));
  assert.ok(relatorio(executarDemo(), "pt").includes("Arquivo de Memória da Internet"));
  assert.ok(relatorio(executarDemo(), "es").includes("Archivo de Memoria de Internet"));
  const svg = gerarGrafico();
  assert.equal(gerarGrafico(), svg);
  assert.ok(svg.startsWith("<svg") && svg.includes("ARA 1397"));
});
