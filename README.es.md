# ARA 1397 · Archivo de Memoria de Internet

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demo de ARA 1397 Archivo de Memoria de Internet](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1397" width="96" align="left">

**Cajones de capturas para la memoria de la web — hash, estado,
duplicados, cobertura y puntuación de preservación, auditados
localmente desde metadatos que tú aportas. Nunca busca una URL.**

ARA 1397 preserva y audita registros de la memoria de internet: le das
metadatos de capturas (url, captured_at, status, hash, tamaño,
etiquetas y, opcionalmente, título y mime) y valida hashes y estados
HTTP, encuentra duplicados url+hash, mapea la cobertura por dominio y
año (incluidos los años faltantes), mide la completitud de los
metadatos, puntúa la preservación (0–100) por captura y lista acciones
de retención/corrección. Dominios y años se leen de tus cadenas, en tu
máquina — sin cuenta, sin telemetría, sin red externa, cero
dependencias (solo la biblioteca estándar de Node 22+, TypeScript con
type stripping).

<br clear="left">

![Página del archivo con el disquete héroe y los cajones de capturas](assets/print.png)

## Qué hace

- **Validación** — esquema de la URL, fecha de captura (ISO o compacta
  `YYYYMMDDHHMMSS`, fechas futuras señaladas), estado HTTP (100–599,
  capturas de error/redirección apuntadas), formato del hash (hex
  md5/sha1/sha256; MD5 marcado como débil), tamaño positivo, etiquetas
  presentes.
- **Duplicados** — misma URL normalizada + mismo hash agrupados, con
  acción de deduplicación que conserva un cuerpo y ambos registros de
  origen.
- **Cobertura** — capturas por dominio (con años, bytes y puntuación
  media), por año (con los años faltantes listados), por clase de
  estado y por etiqueta.
- **Completitud de metadatos** — fracción de los 8 campos esperados
  (url, captured_at, status, hash, tamaño, etiquetas, título, mime)
  presentes y válidos.
- **Puntuación de preservación (0–100)** — completitud (35 pts),
  fuerza del hash (25), éxito de la captura (20), cuerpo almacenado
  (10) y encontrabilidad por etiquetas (10); bandas preservada /
  atención / en riesgo / crítica.
- **Acciones de retención / corrección** — recapturar páginas de
  error, calcular o reforzar hashes, corregir fechas/URL, registrar
  tamaño/título/mime, añadir etiquetas, archivar destinos de
  redirección — priorizadas de crítico a bajo.
- **Página trilingüe del archivo** — interfaz completa en inglés (por
  defecto), portugués y español, con selector EN/PT/ES visible y
  preferencia guardada en `localStorage`. El héroe es un disquete
  ámbar junto a los cajones de capturas; también auditas tu propio
  registro en el formulario.

![Puntuación de preservación por captura, generada por el propio agente](assets/grafico.svg)

## Ejemplo real (demo determinista)

```console
$ ./bin/ara1397 demo --lang es
ARA 1397 Archivo de Memoria de Internet — demo (metadatos ficticios de capturas) (2026-12-17)
Capturas: 10 · URL únicas: 9 · dominios: 5 · almacenado: 2.77 MB
Puntuación media de preservación: 81.84/100 · completitud de metadatos: 91.25%
Bandas: preserved 6 · watch 2 · at_risk 1 · critical 1

Cajones de capturas (puntuación / completitud / estado):
  W01  2001 biblioteca.example       score    100    100%  HTTP 200  preserved
  W02  2005 biblioteca.example       score    100    100%  HTTP 200  preserved  [duplicate]
  W05  2010 jornal.example           score     76    100%  HTTP 404  watch
  W10  1998 observatorio.example     score   23.5     50%  HTTP 503  critical
```

La demo es ficticia (dominios `.example`, fecha de referencia fija
2026-12-17) y totalmente offline. Los informes también hablan inglés y
portugués: `./bin/ara1397 demo --lang en` / `--lang pt`.

## Cómo ejecutar

Requiere Node 22+ (type stripping nativo de TypeScript). Sin paso de
instalación, sin dependencias.

```console
./bin/ara1397 demo                             # demo offline
./bin/ara1397 demo --json                      # la misma demo en JSON
./bin/ara1397 archive exemplo/snapshots.json   # audita tu archivo de metadatos
./bin/ara1397 grafico                          # imprime assets/grafico.svg
./bin/ara1397 serve                            # http://127.0.0.1:13970/
./bin/ara1397 --version
make test                                      # node --test tests/*.test.ts
make check                                     # pruebas + diff del gráfico + demo + ejemplo
```

JSON de entrada: un arreglo de capturas, o `{"snapshots":[...]}`. Cada
captura: `url`, `captured_at`, `status`, `hash`, `size_bytes`,
`tags[]` y, opcionalmente, `id`, `title`, `mime`.

## API (solo local, 127.0.0.1:13970)

| Ruta | Qué devuelve |
|---|---|
| `GET /` | Página trilingüe del archivo (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1397","porta":13970}` |
| `GET /api/demo` | Auditoría completa de las capturas ficticias de la demo |
| `POST /api/archive` | Auditoría de los metadatos que envías en JSON |

## Pruebas

`node --test tests/*.test.ts` cubre el núcleo de preservación
(validación de hash/estado, duplicados, cobertura, completitud,
puntuación, acciones), el contrato de la API HTTP y la regla
trilingüe: el HTML servido incrusta los tres diccionarios con
exactamente el mismo conjunto de claves, el selector EN/PT/ES, el
inglés por defecto y la preferencia en `localStorage`; los tres
README existen y se enlazan entre sí.

## Privacidad

Todo funciona en tu máquina. El servidor escucha solo en
`127.0.0.1:13970`; no hay cuenta, telemetría, CDN ni red externa — en
particular, **las URL se leen como texto y nunca se buscan**. Tus
metadatos de capturas nunca salen de la computadora.

## Límites honestos

Este archivo solo audita metadatos que tú aportas: no rastrea, no
captura ni guarda cuerpos de página, no puede comprobar que un hash
coincida con un cuerpo que nunca vio y no sustituye un archivo web
real (institucional o comunitario), su infraestructura de captura ni
sus políticas de preservación. Las puntuaciones son una heurística
transparente sobre los campos listados arriba, no una certificación
archivística. Los registros de la demo son ficticios.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Ver [LICENSE](LICENSE).
