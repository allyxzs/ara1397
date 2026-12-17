# ARA 1397 · Arquivo de Memória da Internet

[English](README.md) · **Português** · [Español](README.es.md)

![Demo do ARA 1397 Arquivo de Memória da Internet](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1397" width="96" align="left">

**Gavetas de snapshots para a memória da web — hash, status,
duplicatas, cobertura e score de preservação, auditados localmente a
partir de metadados que você fornece. Nunca busca uma URL.**

O ARA 1397 preserva e audita registros da memória da internet: você
entrega metadados de snapshots (url, captured_at, status, hash,
tamanho, tags e, opcionalmente, título e mime) e ele valida hashes e
status HTTP, encontra duplicatas url+hash, mapeia a cobertura por
domínio e ano (incluindo os anos faltantes), mede a completude dos
metadados, dá um score de preservação (0–100) por snapshot e lista
ações de retenção/correção. Domínios e anos são lidos das suas strings,
na sua máquina — sem conta, sem telemetria, sem rede externa, zero
dependências (só a biblioteca padrão do Node 22+, TypeScript com type
stripping).

<br clear="left">

![Página do arquivo com o disquete-herói e as gavetas de snapshots](assets/print.png)

## O que ele faz

- **Validação** — esquema da URL, data de captura (ISO ou compacta
  `YYYYMMDDHHMMSS`, datas futuras sinalizadas), status HTTP (100–599,
  capturas de erro/redirecionamento apontadas), formato do hash (hex
  md5/sha1/sha256; MD5 marcado como fraco), tamanho positivo, tags
  presentes.
- **Duplicatas** — mesma URL normalizada + mesmo hash agrupados, com
  ação de deduplicação que mantém um corpo e os dois registros de
  origem.
- **Cobertura** — snapshots por domínio (com anos, bytes e score
  médio), por ano (com os anos faltantes listados), por classe de
  status e por tag.
- **Completude dos metadados** — fração dos 8 campos esperados (url,
  captured_at, status, hash, tamanho, tags, título, mime) presentes e
  válidos.
- **Score de preservação (0–100)** — completude (35 pts), força do
  hash (25), sucesso da captura (20), corpo armazenado (10) e
  encontrabilidade pelas tags (10); faixas preservado / atenção / em
  risco / crítico.
- **Ações de retenção / correção** — recapturar páginas de erro,
  calcular ou reforçar hashes, corrigir datas/URLs, registrar
  tamanho/título/mime, adicionar tags, arquivar alvos de
  redirecionamento — priorizadas de crítico a baixo.
- **Página trilíngue do arquivo** — interface completa em inglês
  (padrão), português e espanhol, com seletor EN/PT/ES visível e
  preferência salva em `localStorage`. O herói é um disquete âmbar ao
  lado das gavetas de snapshots; você também audita seu próprio
  registro no formulário.

![Score de preservação por snapshot, gerado pelo próprio agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1397 demo --lang pt
ARA 1397 Arquivo de Memória da Internet — demo (metadados fictícios de snapshots) (2026-12-17)
Snapshots: 10 · URLs únicas: 9 · domínios: 5 · armazenado: 2.77 MB
Score médio de preservação: 81.84/100 · completude dos metadados: 91.25%
Faixas: preserved 6 · watch 2 · at_risk 1 · critical 1

Gavetas de snapshots (score / completude / status):
  W01  2001 biblioteca.example       score    100    100%  HTTP 200  preserved
  W02  2005 biblioteca.example       score    100    100%  HTTP 200  preserved  [duplicate]
  W05  2010 jornal.example           score     76    100%  HTTP 404  watch
  W10  1998 observatorio.example     score   23.5     50%  HTTP 503  critical
```

A demo é fictícia (domínios `.example`, data de referência fixa
2026-12-17) e totalmente offline. Os relatórios também falam inglês e
espanhol: `./bin/ara1397 demo --lang en` / `--lang es`.

## Como rodar

Requer Node 22+ (type stripping nativo de TypeScript). Sem etapa de
instalação, sem dependências.

```console
./bin/ara1397 demo                             # demo offline
./bin/ara1397 demo --json                      # a mesma demo em JSON
./bin/ara1397 archive exemplo/snapshots.json   # audita seu arquivo de metadados
./bin/ara1397 grafico                          # imprime assets/grafico.svg
./bin/ara1397 serve                            # http://127.0.0.1:13970/
./bin/ara1397 --version
make test                                      # node --test tests/*.test.ts
make check                                     # testes + diff do gráfico + demo + exemplo
```

JSON de entrada: um array de snapshots, ou `{"snapshots":[...]}`.
Cada snapshot: `url`, `captured_at`, `status`, `hash`, `size_bytes`,
`tags[]` e, opcionalmente, `id`, `title`, `mime`.

## API (só local, 127.0.0.1:13970)

| Rota | O que retorna |
|---|---|
| `GET /` | Página trilíngue do arquivo (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1397","porta":13970}` |
| `GET /api/demo` | Auditoria completa dos snapshots fictícios da demo |
| `POST /api/archive` | Auditoria dos metadados que você envia em JSON |

## Testes

`node --test tests/*.test.ts` cobre o núcleo de preservação (validação
de hash/status, duplicatas, cobertura, completude, score, ações), o
contrato da API HTTP e a regra trilíngue: o HTML servido embute os
três dicionários com exatamente o mesmo conjunto de chaves, o seletor
EN/PT/ES, o padrão em inglês e a preferência em `localStorage`; os
três READMEs existem e se linkam.

## Privacidade

Tudo roda na sua máquina. O servidor escuta só em `127.0.0.1:13970`;
não há conta, telemetria, CDN nem rede externa — em especial, **URLs
são lidas como texto e nunca buscadas**. Seus metadados de snapshots
nunca saem do computador.

## Limites honestos

Este arquivo só audita metadados que você fornece: não rastreia, não
captura nem guarda corpos de página, não consegue conferir se um hash
bate com um corpo que nunca viu e não substitui um arquivo web de
verdade (institucional ou comunitário), sua infraestrutura de captura
nem suas políticas de preservação. Os scores são uma heurística
transparente sobre os campos listados acima, não uma certificação
arquivística. Os registros da demo são fictícios.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
