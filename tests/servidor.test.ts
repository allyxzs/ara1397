import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1397", porta: 13970 });
});

test("GET /api/demo returns the fictional archive audit", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.snapshotCount, 10);
  assert.equal(d.summary.duplicateGroups, 1);
  assert.ok(d.problems.length > 0);
});

test("POST /api/archive audits user snapshot metadata", async () => {
  const r = await fetch(`${baseUrl}/api/archive`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ snapshots: [{ id: "Z1", url: "https://z.example/pagina",
      captured_at: "2012-05-01", status: 200, hash: "a1".repeat(32),
      size_bytes: 24576, tags: ["web", "history"], title: "Página", mime: "text/html" }] }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.snapshots[0].id, "Z1");
  assert.equal(d.snapshots[0].band, "preserved");
  assert.equal(d.snapshots[0].domain, "z.example");
});

test("POST /api/archive rejects invalid JSON and empty input", async () => {
  const bad = await fetch(`${baseUrl}/api/archive`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/archive`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ snapshots: [] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1397"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
