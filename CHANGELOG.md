# Changelog

## 1.0.0 — 2026-12-17

- First release of ARA 1397 Internet Memory Archive (Arquivo de Memória
  da Internet), part of the ARA 13xx family (Culture, Memory & Future).
- Local audit of web snapshot metadata you supply: hash/status
  validation, url+hash duplicates, coverage by domain/year/status/tag,
  metadata completeness, preservation score (0–100) and
  retention/correction actions. Never fetches a URL.
- CLI (`demo`, `archive`, `grafico`, `serve`, `--version`, `--lang
  en|pt|es`), JSON API on 127.0.0.1:13970 and a trilingual page
  (EN default / PT / ES) with an amber floppy-disk hero and snapshot
  drawers. Zero dependencies (Node 22+ type stripping).
