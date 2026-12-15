// Confirmed against the Japanese App Store listing and version history on 2026-12-15.
// Use released features here, not the current development branch.
export const appRelease = {
  storeUrl: 'https://apps.apple.com/jp/app/id6806596060',
  version: '1.0.5',
  releasedAt: '2026-11-15',
  updatedAt: '2026-12-09',
  checkedAt: '2026-12-15',
  minimumOS: 'iOS 16.4 / iPadOS 16.4以降',
} as const;

export function releaseDateLabel(date: string) {
  const [year, month, day] = date.split('-').map(Number);
  return `${year}年${month}月${day}日`;
}
