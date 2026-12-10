/** Herramienta de IA y para qué la uso. */
export interface AiTool {
  readonly name: string;
  readonly use: string;
}

/** Práctica de IA aplicada al equipo. */
export interface AiPractice {
  readonly title: string;
  readonly description: string;
}

/**
 * Contenido del capítulo "Cómo he usado la IA a mi favor".
 */
export interface AiStory {
  readonly tools: readonly AiTool[];
  readonly caseTitle: string;
  readonly problems: readonly string[];
  readonly solution: readonly string[];
  /** Resultado del caso, en palabras (sin cifras). */
  readonly outcome: string;
  readonly practices: readonly AiPractice[];
}
