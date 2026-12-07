/**
 * Perfil de TikTok con videos destacados para incrustar.
 */
export interface TiktokProfile {
  /** Usuario sin arroba (`comiendo_con_el_gaga`). */
  readonly handle: string;
  readonly url: string;
  /** Cifras del perfil, ya redactadas (seguidores, me gusta, video más visto). */
  readonly stats: string;
  /** Identificadores numéricos de los videos a incrustar. */
  readonly videoIds: readonly string[];
}
