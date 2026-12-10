import type { ComponentType } from 'react';
import { ChapterSectionType } from '@/core/enums/chapter-section-type.enum';
import type { ChapterSectionProps } from '@/core/interfaces/chapter-section-props.interface';
import { AchievementsSection } from '@/features/journey/components/sections/achievements-section';
import { ContextSection } from '@/features/journey/components/sections/context-section';
import { HighlightsSection } from '@/features/journey/components/sections/highlights-section';
import { LegacySection } from '@/features/journey/components/sections/legacy-section';
import { ScopeSection } from '@/features/journey/components/sections/scope-section';
import { StackSection } from '@/features/journey/components/sections/stack-section';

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
  [ChapterSectionType.SCOPE]: ScopeSection,
  [ChapterSectionType.HIGHLIGHTS]: HighlightsSection,
  [ChapterSectionType.ACHIEVEMENTS]: AchievementsSection,
  [ChapterSectionType.STACK]: StackSection,
  [ChapterSectionType.LEGACY]: LegacySection,
};

/** Orden de pintado de las secciones, derivado del enum. */
/** Orden de lectura del detalle (el alcance no se muestra: lo cuentan los logros). */
export const SECTION_ORDER: readonly ChapterSectionType[] = Object.values(
  ChapterSectionType,
).filter((type) => type !== ChapterSectionType.SCOPE);

/** Secciones que se leen primero: en el detalle van junto a la portada del capítulo. */
export const LEAD_SECTIONS: ReadonlySet<ChapterSectionType> = new Set([
  ChapterSectionType.ACHIEVEMENTS,
  ChapterSectionType.STACK,
]);
