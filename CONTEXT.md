# Contexto del proyecto — Portafolio profesional (recorrido de carrera)

> Documento de traspaso. Pegar su contenido en las **Instrucciones del proyecto** de Cowork,
> y/o guardarlo como `CONTEXT.md` en la raíz del repositorio.
> Fecha de elaboración: diciembre 2026.

---

## 1. Objetivo del proyecto

Construir un portafolio web que funcione como **recorrido narrativo de carrera**, no como una
landing page convencional.

**Audiencia:** CTOs, headhunters y directores de ingeniería.

**Mensaje a transmitir en menos de 2 minutos:** el autor no es "alguien que programa", sino
alguien que **crece y deja producto y equipos mejores en cada empresa**, con una progresión
de desarrollador a gerente de desarrollo de software.

**Diferenciador:** cada empresa no solo lista logros, sino el **legado** — el producto,
plataforma o práctica valiosa que siguió funcionando después de su salida.

---

## 2. Estructura narrativa

El sitio se compone de **6 capítulos**, uno por empresa. El hilo conductor es el **crecimiento
del alcance**, visible mediante un indicador permanente (riel lateral en escritorio, barra
superior o inferior en móvil):

```
Código → Sistemas → Producto → Equipos → Organización
```

### Estructura fija de cada capítulo

1. **Portada** — logo de la empresa, años, rol, fondo difuminado con el color de marca.
2. **Contexto** — 1 o 2 frases sobre la empresa y el momento de ingreso (máx. 140 caracteres).
3. **Alcance** — responsabilidades: personas, sistemas, presupuesto.
4. **Logros** — 2 o 3 cifras grandes, cada una con una línea de explicación.
5. **Legado** — tarjeta destacada "Lo que dejé".

### Orden general del sitio

```
Hero → Línea de tiempo → Capítulo ×6 → Proyectos destacados → "Lo que dejé" (síntesis) → Cómo lidero → Contacto
```

### Decisiones de navegación ya tomadas

- **Escritorio:** galería horizontal fija (inspirada en mikematas.com). El scroll vertical desplaza
  los logos de izquierda a derecha; el titular (empresa y años) cambia con el capítulo centrado.
  Clic en un logo → detalle a pantalla completa con transición compartida del logo.
- **Móvil:** scroll vertical continuo con capítulos *sticky* y barra de progreso inferior.
- El fondo difuminado de una empresa se funde con el de la siguiente (continuidad visual).
- Los últimos 2 capítulos (etapa gerencial) reciben más espacio y peso visual.
- Los *case studies* abren en vista de detalle sin sacar al usuario del recorrido.
- Deep links por capítulo (`/journey/[slug]`) para compartir un capítulo específico.

---

## 3. Dirección visual

- **Modo claro** como base: fondo crema o blanco cálido, con manchas de color difuminadas detrás.
- **Vidrio esmerilado:** `backdrop-blur`, superficies blancas al 50–70 % de opacidad,
  bordes finos, sombras suaves.
- **Logos de empresa:** escala de grises que cobra color al entrar en su capítulo.
- **Tipografía:** Poppins en todo el sitio (títulos con `font-display`, cuerpo con `font-sans`).
- **Textos cortos:** una idea por bloque, números grandes para los logros.
- **Mobile first.** Elementos ya definidos en el mockup: logo "A.S." arriba a la izquierda,
  menú hamburguesa arriba a la derecha.
- **Descartado:** 3D y WebGL (peso, fallas en móviles de gama media, distracción del mensaje).

---

## 4. Stack tecnológico y versiones

| Capa | Elección | Razón |
|---|---|---|
| Framework | **Next.js 16.x LTS** (App Router) | Línea vigente; Turbopack estable por defecto y React Compiler estable (memoización automática). |
| Lenguaje | **TypeScript 6.0.x** | Ver advertencia abajo. |
| Estilos | **Tailwind CSS 4.x** | Configuración en CSS; los tokens de diseño quedan como variables CSS, ideal para los niveles de blur y opacidad. |
| Linting | **ESLint 10.x** (flat config) | La rama 9 llegó a fin de vida en agosto de 2026. |
| Animación | **Motion (Framer Motion)** | Transiciones de scroll y entrada de capítulos. GSAP solo si se requiere *pinning* complejo. |
| Scroll | **Lenis** | Scroll suave que refuerza la sensación de recorrido. |
| Contenido | **MDX o JSON tipado** en el repo | Una empresa por archivo; editar la historia no toca componentes. |
| Imágenes | **next/image** con blur placeholders | Carga instantánea coherente con la estética. |
| i18n | **next-intl** (ES/EN) | Español sin prefijo (`/`), inglés en `/en`; contenido con tipo `Localized<T>` y textos de interfaz en `src/i18n/messages`. |
| Runtime | **Node 24 LTS** | Fijado en `.nvmrc` y en `engines`. |
| Hosting | **Vercel** + Analytics | Deploy simple y métricas de qué capítulos se leen. |
| Pruebas | **Vitest** + Testing Library; **Playwright** | Unitarias y recorrido completo en viewport móvil. |

### ⚠️ Advertencia crítica sobre TypeScript

TypeScript 7.0 ya está disponible y es un port nativo en Go, cerca de **10× más rápido** que
el 6.0. **No usarlo todavía:** `typescript-eslint` 8.63.0 declara una *peer dependency* de
TypeScript menor a 6.1.0. Con TS 7.0.2 el build compila, pero `npm ci` y `npm run lint` fallan
con un error interno en `@typescript-eslint/typescript-estree`.

**Decisión:** permanecer en **TypeScript 6.0.x** y migrar a 7.x cuando `typescript-eslint`
anuncie soporte oficial. Verificar ese estado antes de cada actualización mayor.

### Notas de instalación

- No se verificaron los números de parche de Tailwind, React ni Motion. Instalar con
  `npm install --save-exact` para que el lockfile fije exactamente lo resuelto.
- Ejecutar `eslint .` directamente: `next lint` quedó deprecado desde Next.js 15.5.
- Antes de fijar `eslint-plugin-tsdoc` o `eslint-plugin-jsdoc`, confirmar que su peer
  dependency acepte ESLint 10.

---

## 5. Arquitectura de carpetas

```
src/
├─ app/                      # Solo rutas y layouts (sin lógica de negocio)
├─ core/                     # Dominio: no depende de React ni de Next
│  ├─ enums/                 # Un enum por archivo  → career-stage.enum.ts
│  ├─ interfaces/            # Una interfaz por archivo → chapter.interface.ts
│  └─ types/                 # Tipos derivados y utilitarios
├─ features/
│  └─ journey/
│     ├─ components/         # Presentacionales, sin acceso a datos
│     ├─ hooks/
│     ├─ services/           # Implementaciones de las interfaces del core
│     └─ registry/           # Mapas enum → componente
├─ shared/                   # UI reutilizable (GlassCard, Button) y utilidades
├─ content/                  # Datos de las 6 empresas, tipados con Chapter
└─ config/                   # Composition root (inyección de dependencias)
```

### Convenciones de nombres de archivo

`kebab-case` + sufijo por rol: `.enum.ts`, `.interface.ts`, `.service.ts`, `.hook.ts`.
El nombre del archivo debe indicar qué contiene sin abrirlo.

---

## 6. Reglas de código innegociables

1. **Idioma:** código, nombres de variables, funciones y tipos en **inglés**.
   Documentación **TSDoc en español**.
2. **Un enum por archivo.** Un enum nunca vive junto a una interfaz o un componente.
3. **Una interfaz por archivo**, en `core/interfaces/`.
4. **Importaciones por alias global** (`@/core/...`). Prohibidas las rutas relativas
   ascendentes (`../`).
5. **Sin barrels gigantes.** Importar archivos concretos, no `index.ts` agregadores
   (dañan el tree-shaking y los tiempos de compilación). Un `index.ts` solo en la
   frontera pública de cada *feature*.
6. **Tipado estricto total.** Prohibido `any`. Propiedades de dominio `readonly`.
7. **Sin amontonar código.** Archivos de máximo ~200 líneas, complejidad ciclomática ≤ 10.
8. **Componentes solo pintan.** La lectura de datos vive en servicios y los efectos de
   scroll en hooks.

### SOLID aplicado

| Principio | Aplicación concreta |
|---|---|
| **S** — Responsabilidad única | Componentes presentacionales; servicios para datos; hooks para efectos. |
| **O** — Abierto/cerrado | `Record<ChapterSectionType, Component>`: agregar una sección no modifica el renderer. |
| **L** — Sustitución de Liskov | Cualquier implementación de `ChapterReader` (JSON, MDX, CMS futuro) es intercambiable. |
| **I** — Segregación de interfaces | Interfaces pequeñas: `ChapterReader` solo lee; no mezcla escritura ni caché. |
| **D** — Inversión de dependencias | Los componentes reciben abstracciones. Solo `config/container.ts` conoce las implementaciones concretas. |

---

## 7. Código de referencia aprobado

### Enum en archivo propio

```ts
// src/core/enums/career-stage.enum.ts

/**
 * Etapas de crecimiento profesional mostradas en el riel del recorrido.
 *
 * @remarks
 * El orden de los miembros refleja la progresión de alcance, de menor a mayor.
 */
export enum CareerStage {
  CODE = 'code',
  SYSTEMS = 'systems',
  PRODUCT = 'product',
  TEAMS = 'teams',
  ORGANIZATION = 'organization',
}
```

### Interfaz de dominio

```ts
// src/core/interfaces/chapter.interface.ts
import type { CareerStage } from '@/core/enums/career-stage.enum';
import type { Achievement } from '@/core/interfaces/achievement.interface';
import type { Legacy } from '@/core/interfaces/legacy.interface';

/**
 * Capítulo del recorrido profesional, equivalente a una empresa.
 */
export interface Chapter {
  /** Identificador único usado en la URL (`/journey/acme`). */
  readonly slug: string;
  readonly company: string;
  readonly role: string;
  readonly stage: CareerStage;
  /** Resumen del contexto de la empresa. Máximo 140 caracteres. */
  readonly context: string;
  readonly achievements: readonly Achievement[];
  readonly legacy: Legacy;
}
```

### Contrato de lectura (Segregación + Inversión)

```ts
// src/core/interfaces/chapter-reader.interface.ts
import type { Chapter } from '@/core/interfaces/chapter.interface';

/**
 * Contrato de solo lectura para obtener capítulos.
 * Los componentes dependen de esta abstracción, no de la fuente de datos.
 */
export interface ChapterReader {
  /** Devuelve todos los capítulos ordenados cronológicamente. */
  getAll(): Promise<readonly Chapter[]>;
  /** Devuelve el capítulo con ese slug, o `undefined` si no existe. */
  getBySlug(slug: string): Promise<Chapter | undefined>;
}
```

### Registro extensible (Abierto/cerrado)

```ts
// src/features/journey/registry/section-renderers.ts

/**
 * Asocia cada tipo de sección con el componente que la renderiza.
 *
 * @remarks
 * Si se agrega un valor al enum y no se registra aquí, la compilación falla.
 */
export const SECTION_RENDERERS: Readonly<
  Record<ChapterSectionType, ComponentType<ChapterSectionProps>>
> = {
  [ChapterSectionType.CONTEXT]: ContextSection,
  [ChapterSectionType.ACHIEVEMENTS]: AchievementsSection,
  [ChapterSectionType.LEGACY]: LegacySection,
};
```

---

## 8. Configuración

### `tsconfig.json` (fragmento obligatorio)

```jsonc
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitOverride": true,
    "noFallthroughCasesInSwitch": true,
    "verbatimModuleSyntax": true,
    "isolatedModules": true,
    "paths": {
      "@/core/*": ["./src/core/*"],
      "@/features/*": ["./src/features/*"],
      "@/shared/*": ["./src/shared/*"],
      "@/content/*": ["./src/content/*"],
      "@/config/*": ["./src/config/*"]
    }
  }
}
```

### `eslint.config.mjs`

```js
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores(['.next/**', 'node_modules/**', 'coverage/**']),
  ...nextVitals,
  {
    files: ['**/*.{ts,tsx}'],
    extends: [tseslint.configs.strictTypeChecked, tseslint.configs.stylisticTypeChecked],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/explicit-function-return-type': ['error', { allowExpressions: true }],
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
      '@typescript-eslint/naming-convention': [
        'error',
        { selector: 'default', format: ['camelCase'] },
        { selector: 'variable', format: ['camelCase', 'UPPER_CASE', 'PascalCase'] },
        { selector: 'typeLike', format: ['PascalCase'] },
        { selector: 'enumMember', format: ['UPPER_CASE'] },
        { selector: 'interface', format: ['PascalCase'], custom: { regex: '^I[A-Z]', match: false } },
      ],
      'no-restricted-imports': ['error', {
        patterns: [{ group: ['../*'], message: 'Usa el alias @/ en lugar de rutas relativas.' }],
      }],
      'max-lines': ['warn', { max: 200, skipBlankLines: true, skipComments: true }],
      complexity: ['warn', 10],
    },
  },
]);
```

### Automatización de calidad

Prettier · Husky + lint-staged (lint y typecheck antes de cada commit) · Lighthouse en CI.

---

## 9. Principios UX/UI móvil

### Interacción
- **Zona del pulgar:** navegación y acciones principales en la parte inferior.
- **Áreas táctiles** de 44–48 px mínimo, con 8 px de separación.
- **Texto de 16 px mínimo** en inputs, para evitar el zoom automático de iOS.
- **Gestos con alternativa visible:** si deslizar cambia de capítulo, debe haber botones también.

### Layout
- `dvh` en lugar de `vh` (las barras del navegador móvil cambian el alto real).
- Respetar `env(safe-area-inset-*)` por notch y barra inferior de iOS.
- Reservar espacio de imágenes y logos con `aspect-ratio` para evitar saltos de layout.

### Vidrio y blur sin penalizar rendimiento
- Máximo 2–3 capas con `backdrop-filter` visibles simultáneamente.
- Respaldo sólido con `@supports not (backdrop-filter: blur(1px))`.
- Contraste mínimo 4.5:1; el texto va sobre superficies opacas al 70–85 %, nunca sobre blur directo.

### Movimiento y carga
- `prefers-reduced-motion` desactiva parallax y transiciones largas.
- `content-visibility: auto` en capítulos fuera de pantalla.
- **Metas medidas en CI:** LCP < 2.5 s · INP < 200 ms · CLS < 0.1.

### Orientación del usuario
- Indicador de progreso siempre visible ("Capítulo 3 de 6").

---

## 10. Pendientes — información por recopilar

Para cada una de las **6 empresas** falta reunir:

- [ ] Nombre, años y rol (indicar si el rol cambió dentro de la empresa)
- [ ] Tamaño del equipo a cargo, si aplica
- [ ] 2 o 3 logros con cifras aproximadas
- [ ] Legado: qué quedó funcionando o mejor tras la salida
- [ ] Logo de la empresa y color de marca
- [ ] **Restricciones de NDA:** qué se puede mencionar y qué debe quedar en términos generales

Estructura sugerida en el repositorio:

```
src/content/chapters/
├─ 01-<empresa>.ts
├─ 02-<empresa>.ts
├─ ...
└─ 06-<empresa>.ts
```

---

## 11. Nota de seguridad para Cowork

Dentro de una carpeta adjunta, el agente tiene lectura y escritura sobre cualquier archivo
que la cuenta del sistema operativo pueda alcanzar. **No colocar en la carpeta conectada:**
archivos `.env` con credenciales, documentos bajo NDA ni material con datos sensibles de
las empresas.

Usar una carpeta dedicada (por ejemplo `~/DevProjects/portfolio`), nunca la carpeta personal
completa ni una raíz sincronizada de almacenamiento en la nube.