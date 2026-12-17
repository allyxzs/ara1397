// pagina.ts — trilingual archive page (EN default, PT, ES).
// Hero component: a big amber floppy disk beside snapshot drawers.
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.

export const DICIONARIOS = {
  en: {
    title: "Internet Memory Archive",
    subtitle: "Snapshot drawers for the memory of the web: hash, status, duplicates, coverage and preservation score — from metadata you supply.",
    cabinet: "Archive cabinet · local only · never fetches a URL",
    avgScore: "Average preservation",
    snapshots: "Snapshots filed",
    domains: "Domains",
    completeness: "Metadata completeness",
    duplicates: "Duplicate groups",
    drawers: "Snapshot drawers",
    coverage: "Coverage by year",
    problems: "Problems to fix",
    noProblems: "No problems in these records.",
    actions: "Retention / correction actions",
    recommendations: "Recommended next steps",
    loadDemo: "Reload demo snapshots",
    addTitle: "File your own snapshot record",
    addHint: "Type metadata from a capture you already hold. The URL is parsed as text only — nothing is fetched, nothing leaves this machine.",
    fUrl: "URL (text only, never fetched)", fDate: "Captured at (ISO date)", fStatus: "HTTP status",
    fHash: "Hash (md5 / sha1 / sha256 hex)", fSize: "Size (bytes)", fTags: "Tags (comma separated)",
    fTitle: "Page title", fMime: "Content type",
    fileIt: "Audit this record",
    result: "Audit result",
    error: "Could not audit. Check the values and try again.",
    loading: "Opening the drawers…",
    score: "score", complete: "complete", duplicate: "duplicate", http: "HTTP",
    band_preserved: "Preserved", band_watch: "Watch", band_at_risk: "At risk", band_critical: "Critical",
    sev_critical: "Critical", sev_high: "High", sev_medium: "Medium", sev_low: "Low",
    rec_fix_critical: "Fix critical/high problems first (URL, date, hash).",
    rec_dedupe: "Dedupe url+hash copies: one body, both provenance records.",
    rec_recapture_errors: "Recapture pages whose capture returned an error status.",
    rec_hash_everything: "Compute a SHA-256 for every capture without a valid hash.",
    rec_fill_year_gaps: "Look for captures in the missing years of the coverage.",
    rec_tag_untagged: "Tag the untagged snapshots so they can be found later.",
    rec_verify_copies: "Verify stored copies against their hashes on a schedule.",
    rec_routine: "Keep routine verification of hashes and copies.",
    limits: "Honest limits: this cabinet only audits metadata you provide. It never fetches a URL, stores no page bodies and does not replace a real web archive (institutional or community) or its preservation policies. Demo records are fictional (.example).",
    footer: "ARA 1397 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
    floppyLabel: "WEB MEMORY · 1998–2026",
    gaps: "gap years",
  },
  pt: {
    title: "Arquivo de Memória da Internet",
    subtitle: "Gavetas de snapshots para a memória da web: hash, status, duplicatas, cobertura e score de preservação — a partir de metadados que você fornece.",
    cabinet: "Arquivo de gavetas · só local · nunca busca uma URL",
    avgScore: "Preservação média",
    snapshots: "Snapshots arquivados",
    domains: "Domínios",
    completeness: "Completude dos metadados",
    duplicates: "Grupos duplicados",
    drawers: "Gavetas de snapshots",
    coverage: "Cobertura por ano",
    problems: "Problemas a corrigir",
    noProblems: "Nenhum problema nestes registros.",
    actions: "Ações de retenção / correção",
    recommendations: "Próximos passos recomendados",
    loadDemo: "Recarregar snapshots da demo",
    addTitle: "Arquive seu próprio registro de snapshot",
    addHint: "Digite metadados de uma captura que você já tem. A URL é lida só como texto — nada é buscado, nada sai desta máquina.",
    fUrl: "URL (só texto, nunca buscada)", fDate: "Capturado em (data ISO)", fStatus: "Status HTTP",
    fHash: "Hash (hex md5 / sha1 / sha256)", fSize: "Tamanho (bytes)", fTags: "Tags (separadas por vírgula)",
    fTitle: "Título da página", fMime: "Tipo de conteúdo",
    fileIt: "Auditar este registro",
    result: "Resultado da auditoria",
    error: "Não foi possível auditar. Confira os valores e tente de novo.",
    loading: "Abrindo as gavetas…",
    score: "score", complete: "completo", duplicate: "duplicado", http: "HTTP",
    band_preserved: "Preservado", band_watch: "Atenção", band_at_risk: "Em risco", band_critical: "Crítico",
    sev_critical: "Crítico", sev_high: "Alto", sev_medium: "Médio", sev_low: "Baixo",
    rec_fix_critical: "Corrija primeiro os problemas críticos/altos (URL, data, hash).",
    rec_dedupe: "Deduplique cópias url+hash: um corpo, os dois registros de origem.",
    rec_recapture_errors: "Recapture páginas cuja captura retornou status de erro.",
    rec_hash_everything: "Calcule um SHA-256 para cada captura sem hash válido.",
    rec_fill_year_gaps: "Procure capturas nos anos faltantes da cobertura.",
    rec_tag_untagged: "Etiquete os snapshots sem tags para achá-los depois.",
    rec_verify_copies: "Verifique as cópias guardadas contra os hashes com regularidade.",
    rec_routine: "Mantenha a verificação de rotina de hashes e cópias.",
    limits: "Limites honestos: este arquivo só audita metadados que você fornece. Nunca busca uma URL, não guarda corpos de página e não substitui um arquivo web de verdade (institucional ou comunitário) nem suas políticas de preservação. Os registros da demo são fictícios (.example).",
    footer: "ARA 1397 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
    floppyLabel: "MEMÓRIA DA WEB · 1998–2026",
    gaps: "anos faltantes",
  },
  es: {
    title: "Archivo de Memoria de Internet",
    subtitle: "Cajones de capturas para la memoria de la web: hash, estado, duplicados, cobertura y puntuación de preservación — desde metadatos que tú aportas.",
    cabinet: "Archivo de cajones · solo local · nunca busca una URL",
    avgScore: "Preservación media",
    snapshots: "Capturas archivadas",
    domains: "Dominios",
    completeness: "Completitud de metadatos",
    duplicates: "Grupos duplicados",
    drawers: "Cajones de capturas",
    coverage: "Cobertura por año",
    problems: "Problemas por corregir",
    noProblems: "Sin problemas en estos registros.",
    actions: "Acciones de retención / corrección",
    recommendations: "Próximos pasos recomendados",
    loadDemo: "Recargar capturas de la demo",
    addTitle: "Archiva tu propio registro de captura",
    addHint: "Escribe metadatos de una captura que ya tienes. La URL se lee solo como texto — no se busca nada, nada sale de esta máquina.",
    fUrl: "URL (solo texto, nunca buscada)", fDate: "Capturada el (fecha ISO)", fStatus: "Estado HTTP",
    fHash: "Hash (hex md5 / sha1 / sha256)", fSize: "Tamaño (bytes)", fTags: "Etiquetas (separadas por comas)",
    fTitle: "Título de la página", fMime: "Tipo de contenido",
    fileIt: "Auditar este registro",
    result: "Resultado de la auditoría",
    error: "No se pudo auditar. Revisa los valores e inténtalo de nuevo.",
    loading: "Abriendo los cajones…",
    score: "puntos", complete: "completo", duplicate: "duplicado", http: "HTTP",
    band_preserved: "Preservada", band_watch: "Atención", band_at_risk: "En riesgo", band_critical: "Crítica",
    sev_critical: "Crítico", sev_high: "Alto", sev_medium: "Medio", sev_low: "Bajo",
    rec_fix_critical: "Corrige primero los problemas críticos/altos (URL, fecha, hash).",
    rec_dedupe: "Deduplica copias url+hash: un cuerpo, ambos registros de origen.",
    rec_recapture_errors: "Recaptura páginas cuya captura devolvió estado de error.",
    rec_hash_everything: "Calcula un SHA-256 para cada captura sin hash válido.",
    rec_fill_year_gaps: "Busca capturas en los años faltantes de la cobertura.",
    rec_tag_untagged: "Etiqueta las capturas sin etiquetas para encontrarlas después.",
    rec_verify_copies: "Verifica las copias guardadas contra sus hashes con regularidad.",
    rec_routine: "Mantén la verificación rutinaria de hashes y copias.",
    limits: "Límites honestos: este archivo solo audita metadatos que tú aportas. Nunca busca una URL, no guarda cuerpos de página y no sustituye un archivo web real (institucional o comunitario) ni sus políticas de preservación. Los registros de la demo son ficticios (.example).",
    footer: "ARA 1397 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
    floppyLabel: "MEMORIA DE LA WEB · 1998–2026",
    gaps: "años faltantes",
  },
} as const;

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1397 · Internet Memory Archive</title>
<style>
  * { box-sizing: border-box; }
  body { margin:0; font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
    background: radial-gradient(1100px 560px at 12% -10%, #4a3208 0%, transparent 55%),
                radial-gradient(900px 520px at 105% 0%, #33240a 0%, transparent 50%),
                #140d04; color:#fef3c7; }
  .wrap { max-width:1180px; margin:0 auto; padding:22px 18px 40px; }
  header { display:flex; flex-wrap:wrap; gap:14px; align-items:flex-start; justify-content:space-between; }
  .kicker { letter-spacing:.22em; font-size:12px; color:#fbbf24; font-weight:700; }
  h1 { margin:4px 0 6px; font-size:clamp(28px,4.5vw,44px); line-height:1.05; }
  .sub { color:#e7cf9b; max-width:640px; margin:0; line-height:1.5; }
  .langs { display:flex; gap:6px; flex-wrap:wrap; }
  .langs button { background:rgba(255,214,120,.08); color:#fde68a; border:1px solid rgba(251,191,36,.45);
    border-radius:999px; padding:8px 16px; font-weight:700; cursor:pointer; }
  .langs button.on { background:#f59e0b; color:#1c1204; border-color:#f59e0b; }
  .hero { display:grid; grid-template-columns:minmax(240px,340px) 1fr; gap:18px; margin-top:22px; }
  @media (max-width:760px){ .hero{ grid-template-columns:1fr; } }
  /* --- the floppy disk hero --- */
  .floppy { position:relative; aspect-ratio:1/1; max-width:340px; width:100%; margin:0 auto;
    background:linear-gradient(150deg,#3b2a10,#241806 60%,#1a1104);
    border:1px solid rgba(251,191,36,.5); border-radius:18px 18px 18px 34px;
    box-shadow:0 24px 60px rgba(0,0,0,.55), inset 0 1px 0 rgba(253,230,138,.25);
    clip-path: polygon(0 0, 82% 0, 100% 14%, 100% 100%, 0 100%); padding:22px; }
  .shutter { width:52%; height:34%; margin:0 auto; border-radius:8px;
    background:linear-gradient(180deg,#d6c48f,#8a7648); position:relative; }
  .shutter::after { content:""; position:absolute; right:12%; top:14%; width:26%; height:72%;
    background:#241806; border-radius:4px; }
  .label { margin-top:16px; background:linear-gradient(180deg,#fff7dd,#fde9b8); color:#3a2a08;
    border-radius:10px; padding:14px 16px; min-height:38%; }
  .label .lab { font-size:11px; letter-spacing:.18em; font-weight:800; color:#92600a; }
  .label .big { font-size:52px; font-weight:900; line-height:1; margin:6px 0 2px; }
  .label .cap { font-size:13px; color:#6b4d12; font-weight:600; }
  .stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:12px; align-content:start; }
  .card { background:rgba(255,220,140,.06); border:1px solid rgba(251,191,36,.22);
    border-radius:18px; padding:16px; backdrop-filter: blur(8px); }
  .card .n { font-size:34px; font-weight:900; color:#fbbf24; line-height:1; }
  .card .l { color:#e7cf9b; font-size:13px; margin-top:6px; line-height:1.35; }
  h2 { font-size:20px; margin:30px 0 12px; }
  .drawers { display:grid; grid-template-columns:repeat(auto-fill,minmax(250px,1fr)); gap:12px; }
  .drawer { background:linear-gradient(180deg,rgba(255,220,140,.09),rgba(255,220,140,.03));
    border:1px solid rgba(251,191,36,.28); border-radius:14px; padding:14px 16px 16px; position:relative; }
  .drawer::before { content:""; position:absolute; top:10px; left:50%; transform:translateX(-50%);
    width:64px; height:9px; border-radius:99px; background:rgba(251,191,36,.55); }
  .drawer .id { margin-top:14px; font-weight:900; font-size:17px; overflow-wrap:anywhere; }
  .drawer .dom { color:#fbbf24; font-size:13px; overflow-wrap:anywhere; }
  .drawer .meta { color:#e7cf9b; font-size:13px; margin-top:6px; line-height:1.5; overflow-wrap:anywhere; }
  .meter { height:9px; border-radius:99px; background:rgba(255,255,255,.10); margin-top:10px; overflow:hidden; }
  .meter i { display:block; height:100%; border-radius:99px;
    background:linear-gradient(90deg,#b45309,#fbbf24,#fde68a); }
  .pill { display:inline-block; border:1px solid rgba(251,191,36,.5); color:#fde68a;
    border-radius:999px; padding:2px 10px; font-size:12px; font-weight:700; margin-top:8px; }
  .pill.bad { border-color:rgba(248,113,113,.7); color:#fca5a5; }
  .years { display:flex; flex-wrap:wrap; gap:8px; align-items:flex-end; }
  .year { text-align:center; min-width:52px; }
  .year .bar { margin:0 auto; width:30px; border-radius:7px 7px 3px 3px;
    background:linear-gradient(180deg,#fde68a,#d97706); }
  .year .y { font-size:12px; color:#e7cf9b; margin-top:5px; }
  .list { display:grid; gap:8px; }
  .row { background:rgba(255,220,140,.05); border:1px solid rgba(251,191,36,.18);
    border-radius:12px; padding:10px 14px; font-size:14px; line-height:1.5; overflow-wrap:anywhere; }
  .row b { color:#fbbf24; }
  form { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:12px; }
  label { font-size:13px; color:#e7cf9b; display:grid; gap:6px; }
  input { background:rgba(0,0,0,.35); border:1px solid rgba(251,191,36,.35); color:#fef3c7;
    border-radius:10px; padding:10px 12px; font-size:15px; width:100%; }
  .btn { background:#f59e0b; color:#1c1204; border:0; border-radius:999px; padding:12px 22px;
    font-weight:900; cursor:pointer; font-size:15px; }
  .btn.ghost { background:transparent; color:#fde68a; border:1px solid rgba(251,191,36,.55); }
  .limits, footer { color:#c9a86a; font-size:13px; line-height:1.6; margin-top:26px; }
  .toolbar { margin-top:16px; display:flex; flex-wrap:wrap; gap:10px; }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <div class="kicker">ARA 1397 · <span data-i18n="cabinet"></span></div>
      <h1 data-i18n="title"></h1>
      <p class="sub" data-i18n="subtitle"></p>
    </div>
    <nav class="langs" aria-label="Language">
      <button type="button" data-lang="en">EN</button>
      <button type="button" data-lang="pt">PT</button>
      <button type="button" data-lang="es">ES</button>
    </nav>
  </header>

  <section class="hero">
    <div class="floppy" aria-hidden="true">
      <div class="shutter"></div>
      <div class="label">
        <div class="lab" data-i18n="floppyLabel"></div>
        <div class="big" id="floppyScore">–</div>
        <div class="cap" data-i18n="avgScore"></div>
      </div>
    </div>
    <div class="stats" id="stats"></div>
  </section>
  <div class="toolbar"><button class="btn ghost" id="reload" data-i18n="loadDemo"></button></div>

  <h2 data-i18n="drawers"></h2>
  <section class="drawers" id="drawers"><p data-i18n="loading"></p></section>

  <h2 data-i18n="coverage"></h2>
  <section class="card"><div class="years" id="years"></div><p class="meta" id="gaps" style="color:#e7cf9b"></p></section>

  <h2 data-i18n="problems"></h2>
  <section class="list" id="problems"></section>

  <h2 data-i18n="actions"></h2>
  <section class="list" id="actions"></section>

  <h2 data-i18n="recommendations"></h2>
  <section class="list" id="recs"></section>

  <h2 data-i18n="addTitle"></h2>
  <p class="sub" data-i18n="addHint"></p>
  <form id="form" style="margin-top:14px">
    <label><span data-i18n="fUrl"></span><input id="fUrl" required value="https://arquivo.example/pagina"></label>
    <label><span data-i18n="fDate"></span><input id="fDate" required value="2012-05-01"></label>
    <label><span data-i18n="fStatus"></span><input id="fStatus" type="number" min="100" max="599" value="200"></label>
    <label><span data-i18n="fHash"></span><input id="fHash" value="${"a1".repeat(32)}"></label>
    <label><span data-i18n="fSize"></span><input id="fSize" type="number" min="0" value="24576"></label>
    <label><span data-i18n="fTags"></span><input id="fTags" value="web, history"></label>
    <label><span data-i18n="fTitle"></span><input id="fTitle" value="Página arquivada"></label>
    <label><span data-i18n="fMime"></span><input id="fMime" value="text/html"></label>
  </form>
  <div class="toolbar"><button class="btn" id="fileIt" data-i18n="fileIt"></button></div>
  <h2 data-i18n="result"></h2>
  <section class="list" id="result"></section>

  <p class="limits" data-i18n="limits"></p>
  <footer data-i18n="footer"></footer>
</div>
<script id="i18n-data" type="application/json">${i18n}</script>
<script>
  const D = JSON.parse(document.getElementById("i18n-data").textContent);
  let lang = localStorage.getItem("ara1397-lang") || "en";
  if (!D[lang]) lang = "en";
  let data = null;
  const t = (k) => (D[lang] && D[lang][k]) || D.en[k] || k;
  const esc = (s) => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");

  function applyLang() {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    document.title = "ARA 1397 · " + t("title");
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
    if (data) render(data);
  }
  document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => {
    lang = b.dataset.lang;
    localStorage.setItem("ara1397-lang", lang);
    applyLang();
  }));

  function render(a) {
    const s = a.summary;
    document.getElementById("floppyScore").textContent = s.averageScore;
    const cards = [
      [s.snapshotCount, t("snapshots")], [s.domainCount, t("domains")],
      [s.averageCompleteness + "%", t("completeness")], [s.duplicateGroups, t("duplicates")],
    ];
    document.getElementById("stats").innerHTML = cards.map(([n, l]) =>
      '<div class="card"><div class="n">' + esc(n) + '</div><div class="l">' + esc(l) + "</div></div>").join("");
    document.getElementById("drawers").innerHTML = a.snapshots.map((x) =>
      '<article class="drawer"><div class="id">' + esc(x.id) + " · " + esc(x.year ?? "????") + "</div>" +
      '<div class="dom">' + esc(x.domain) + "</div>" +
      '<div class="meta">' + esc(x.title || x.url) + "<br>" + t("http") + " " + esc(x.status ?? "—") +
      " · " + esc(x.hashAlgorithm) + " · " + esc(x.sizeBytes) + " B<br>" +
      t("score") + " <b>" + x.preservationScore + "</b>/100 · " + x.completeness + "% " + t("complete") + "</div>" +
      '<div class="meter"><i style="width:' + x.preservationScore + '%"></i></div>' +
      '<span class="pill' + (x.band === "critical" || x.band === "at_risk" ? " bad" : "") + '">' + t("band_" + x.band) + "</span>" +
      (x.duplicate ? ' <span class="pill bad">' + t("duplicate") + "</span>" : "") + "</article>").join("");
    const maxY = Math.max(1, ...a.coverageByYear.map((c) => c.snapshots));
    document.getElementById("years").innerHTML = a.coverageByYear.map((c) =>
      '<div class="year"><div class="bar" style="height:' + (18 + 62 * c.snapshots / maxY) + 'px"></div>' +
      '<div class="y">' + c.year + "<br>×" + c.snapshots + "</div></div>").join("");
    document.getElementById("gaps").textContent = s.missingYears.length
      ? t("gaps") + ": " + s.missingYears.join(", ") : "";
    document.getElementById("problems").innerHTML = a.problems.length
      ? a.problems.map((p) => '<div class="row"><b>' + t("sev_" + p.severity) + "</b> · " +
          esc(p.snapshotId) + " · " + esc(p.code) + " — " + esc(p.detail) + "</div>").join("")
      : '<div class="row">' + t("noProblems") + "</div>";
    document.getElementById("actions").innerHTML = a.actions.slice(0, 10).map((x) =>
      '<div class="row"><b>' + t("sev_" + x.priority) + "</b> · " + esc(x.snapshotId) +
      " · " + esc(x.code) + " — " + esc(x.detail) + "</div>").join("");
    document.getElementById("recs").innerHTML = s.recommendations.map((r) =>
      '<div class="row">' + esc(t("rec_" + r)) + "</div>").join("");
  }

  async function loadDemo() {
    const r = await fetch("/api/demo");
    data = await r.json();
    render(data);
  }
  document.getElementById("reload").addEventListener("click", loadDemo);
  document.getElementById("fileIt").addEventListener("click", async () => {
    const out = document.getElementById("result");
    try {
      const body = { snapshots: [{
        id: "YOU", url: document.getElementById("fUrl").value,
        captured_at: document.getElementById("fDate").value,
        status: Number(document.getElementById("fStatus").value),
        hash: document.getElementById("fHash").value.trim(),
        size_bytes: Number(document.getElementById("fSize").value),
        tags: document.getElementById("fTags").value.split(",").map((x) => x.trim()).filter(Boolean),
        title: document.getElementById("fTitle").value,
        mime: document.getElementById("fMime").value,
      }]};
      const r = await fetch("/api/archive", { method: "POST",
        headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
      const a = await r.json();
      if (!r.ok) throw new Error(a.error || "error");
      const x = a.snapshots[0];
      out.innerHTML = '<div class="row"><b>' + x.preservationScore + "/100</b> · " + t("band_" + x.band) +
        " · " + x.completeness + "% " + t("complete") + " · " + esc(x.domain) + " · " + esc(x.year ?? "????") +
        (a.problems.length ? "<br>" + a.problems.map((p) => esc(p.code)).join(", ") : "") + "</div>";
    } catch (e) {
      out.innerHTML = '<div class="row">' + t("error") + "</div>";
    }
  });

  applyLang();
  loadDemo();
</script>
</body>
</html>
`;
}
