// Arte provisória de cada humor (emoji + degradê) usada quando ainda não há foto em mood-visual.ts.
export const MOOD_ARTE: Record<string, { emoji: string; hue: number }> = {
  feliz: { emoji: '☀️', hue: 85 },
  melancolico: { emoji: '🌧️', hue: 250 },
  revoltado: { emoji: '🔥', hue: 25 },
  focado: { emoji: '🎯', hue: 200 },
  energetico: { emoji: '⚡', hue: 140 },
  nostalgico: { emoji: '📼', hue: 55 },
  apaixonado: { emoji: '💘', hue: 0 },
  desiludido: { emoji: '🥀', hue: 300 },
  calmo: { emoji: '🌿', hue: 170 },
  surpresa: { emoji: '🎁', hue: 275 },
};

export function gradienteMood(id: string): string {
  const h = MOOD_ARTE[id]?.hue ?? 160;
  return `linear-gradient(135deg, oklch(0.72 0.15 ${h}), oklch(0.38 0.12 ${(h + 50) % 360}))`;
}
