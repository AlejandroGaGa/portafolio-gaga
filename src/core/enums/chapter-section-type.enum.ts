/**
 * Tipos de sección que componen el cuerpo de un capítulo.
 *
 * @remarks
 * El orden de los miembros es el orden en que se pintan las secciones: primero el impacto
 * (alcance, logros y stack), después el trabajo y el legado, y al final el contexto.
 * Todo miembro nuevo debe registrarse en `SECTION_RENDERERS`.
 */
export enum ChapterSectionType {
  SCOPE = 'scope',
  ACHIEVEMENTS = 'achievements',
  STACK = 'stack',
  HIGHLIGHTS = 'highlights',
  LEGACY = 'legacy',
  CONTEXT = 'context',
}
