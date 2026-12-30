export function contributionTile(width: number) {
  const preferred = Math.round(Math.max(10, Math.min(width * .0118, 22)));
  if (width <= 600) return Math.max(4, Math.min(preferred, Math.floor((width - 32) / 47.5)));
  return Math.max(7, Math.min(preferred, Math.floor((width - 68) / 31)));
}

export function contributionCell(tile: number) {
  if (tile < 10) return { inset: .5, size: tile - 1, radius: tile * .18 };
  const gap = Math.max(1, Math.round(tile * .1));
  return { inset: 1, size: tile - gap - 1, radius: Math.max(2, tile * .18) };
}
