import { CareerStage } from '@/core/enums/career-stage.enum';

/** Etapas gerenciales: sus capítulos reciben más espacio y peso visual. */
export const LEADERSHIP_STAGES: ReadonlySet<CareerStage> = new Set([
  CareerStage.TEAMS,
  CareerStage.ORGANIZATION,
]);
