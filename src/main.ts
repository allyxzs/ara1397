// main.ts — CLI of ARA 1397 Internet Memory Archive
// (Arquivo de Memória da Internet).
//
//   bin/ara1397 demo [--json] [--lang en|pt|es]
//   bin/ara1397 archive exemplo/snapshots.json [--json] [--lang en|pt|es]
//   bin/ara1397 grafico [file.svg]
//   bin/ara1397 serve [--porta 13970]
//   bin/ara1397 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analisar, ErroArquivo } from "./arquivo.ts";
import { executarDemo, relatorio } from "./demo.ts";
import type { Lang } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1397 · Internet Memory Archive ${VERSAO}
A floppy-drawer archive for the memory of the web — local and private.

Preserves and audits records of internet memory from snapshot metadata
YOU supply: url, captured_at, status, hash, size and tags become
hash/status validation, url+hash duplicate detection, coverage by
domain and year, metadata completeness, a preservation score (0–100)
and retention/correction actions. It never fetches a URL: domains and
years are parsed from your strings, on your machine only.

Usage:
  ./bin/ara1397 demo                            offline demo (fictional snapshots)
  ./bin/ara1397 demo --json                     the same demo as JSON
  ./bin/ara1397 demo --lang pt                  report in Portuguese (en|pt|es)
  ./bin/ara1397 archive exemplo/snapshots.json  audit snapshot metadata from JSON
  ./bin/ara1397 archive file.json --json        full audit as JSON
  ./bin/ara1397 grafico                         print assets/grafico.svg
  ./bin/ara1397 grafico out.svg                 write the chart to out.svg
  ./bin/ara1397 serve                           archive at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1397 --version                       version
  ./bin/ara1397 help                            this help

Input JSON: an array of snapshots, or {"snapshots":[...]}. Each snapshot:
  url, captured_at (ISO or YYYYMMDDHHMMSS), status, hash (md5/sha1/sha256
  hex), size_bytes, tags[], and optionally id, title, mime.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

function langDe(args: string[]): Lang {
  const v = (opcao(args, "--lang") ?? "en").toLowerCase();
  if (v === "en" || v === "pt" || v === "es") return v;
  throw new ErroArquivo("--lang must be en, pt or es");
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1397 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json")
        ? JSON.stringify(demo, null, 2)
        : relatorio(demo, langDe(rest)).trimEnd());
    } else if (cmd === "archive" || cmd === "arquivar") {
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroArquivo("usage: ara1397 archive <snapshots.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroArquivo(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const analise = analisar(parsed);
      console.log(rest.includes("--json")
        ? JSON.stringify(analise, null, 2)
        : relatorio(analise, langDe(rest), `archive audit of ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroArquivo("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
