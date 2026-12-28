/**
 * Formata segundos como "m:ss" (ex.: 90 -> "1:30").
 * Vai ser usada pelo cronômetro de descanso na Fase 1.
 */
export function formatDuration(totalSeconds: number): string {
  // Valores negativos podem aparecer quando o cronômetro passa do fim
  // (endsAt - Date.now() < 0); nesse caso mostramos zero.
  const safe = Math.max(0, Math.ceil(totalSeconds))
  const minutes = Math.floor(safe / 60)
  const seconds = safe % 60
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}
