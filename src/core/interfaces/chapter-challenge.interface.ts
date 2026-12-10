/**
 * El reto más fuerte de un capítulo, contado como historia: situación, reto, acciones,
 * resultado y aprendizaje.
 */
export interface ChapterChallenge {
  readonly title: string;
  readonly situation: string;
  readonly obstacle: string;
  readonly actions: readonly string[];
  readonly result: string;
  readonly lesson: string;
}
