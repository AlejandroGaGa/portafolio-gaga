import type { AiStory } from '@/core/interfaces/ai-story.interface';
import type { ChapterChallenge } from '@/core/interfaces/chapter-challenge.interface';
import type { CareerStage } from '@/core/enums/career-stage.enum';
import type { About } from '@/core/interfaces/about.interface';
import type { Achievement } from '@/core/interfaces/achievement.interface';
import type { ChapterBrand } from '@/core/interfaces/chapter-brand.interface';
import type { ChapterClient } from '@/core/interfaces/chapter-client.interface';
import type { ChapterPeriod } from '@/core/interfaces/chapter-period.interface';
import type { ChapterScope } from '@/core/interfaces/chapter-scope.interface';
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
  readonly period: ChapterPeriod;
  /** Texto que reemplaza a las fechas (capítulo personal: "Desde siempre"). */
  readonly periodLabel?: string;
  readonly brand: ChapterBrand;
  /** Cliente final, cuando el trabajo fue de consultoría. */
  readonly client?: ChapterClient;
  /** Resumen del contexto de la empresa. Máximo 140 caracteres. */
  readonly context: string;
  /** Resultado principal en una frase: lo primero que se lee del capítulo. */
  readonly impact: string;
  /**
   * La historia del capítulo en primera persona: cómo llegué, qué aprendí y por qué me fui.
   * Aquí se explican los cruces de fechas con otros capítulos.
   */
  readonly story: string;
  readonly scope: ChapterScope;
  /** Responsabilidades y trabajo realizado, una idea por elemento. */
  readonly highlights: readonly string[];
  /** Tecnologías y herramientas principales. */
  readonly stack: readonly string[];
  readonly achievements: readonly Achievement[];
  readonly legacy: Legacy;
  /**
   * Contenido personal: convierte el capítulo en el capítulo 0 ("Más allá del código"),
   * que se pinta con pasatiempos y valores en lugar de logros laborales.
   */
  readonly personal?: About;
  /** El reto más fuerte del capítulo (botón en el inicio). */
  readonly challenge?: ChapterChallenge;
  /** Capítulo especial sobre cómo uso la IA. */
  readonly aiStory?: AiStory;
  /** Capítulo interactivo: el reto de arquitectura para devs. */
  readonly game?: boolean;
  /** Aclaración corta junto al puesto (por ejemplo, "Proyecto de consultoría"). */
  readonly tag?: string;
}
