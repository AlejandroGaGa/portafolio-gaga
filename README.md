# Portafolio — recorrido de carrera

Sitio narrativo de carrera (6 capítulos, uno por empresa). Contexto completo, reglas y
decisiones en [`CONTEXT.md`](./CONTEXT.md).

## Requisitos

- Node 24 LTS (`nvm use`)
- pnpm (se activa con Corepack: `corepack enable`)

## Comandos

| Comando                     | Qué hace                                              |
| --------------------------- | ----------------------------------------------------- |
| `pnpm install`              | Instala dependencias (versiones exactas del lockfile) |
| `pnpm dev`                  | Servidor de desarrollo en http://localhost:3000       |
| `pnpm build` / `pnpm start` | Compilación y servidor de producción                  |
| `pnpm lint`                 | ESLint 10 (flat config)                               |
| `pnpm typecheck`            | `tsc --noEmit`                                        |
| `pnpm format`               | Prettier                                              |

Husky ejecuta `lint-staged` y `typecheck` antes de cada commit.

## Contenido

Los capítulos viven en `src/content/chapters/` y hoy son **datos de ejemplo**
(`Empresa Uno` … `Empresa Seis`). Reemplazarlos no requiere tocar componentes.
