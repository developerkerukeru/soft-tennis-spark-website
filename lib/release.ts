// Confirmed against the Japanese App Store and Google Play listings on 2026-12-19.
// Use released features here, not the current development branch.
export const appRelease = {
  storeUrl: 'https://apps.apple.com/jp/app/id6806596060',
  androidStoreUrl: 'https://play.google.com/store/apps/details?id=com.softtennisspark.game',
  version: '1.0.7',
  releasedAt: '2026-11-15',
  updatedAt: '2026-12-19',
  checkedAt: '2026-12-19',
  minimumOS: 'iOS 16.4 / iPadOS 16.4以降',
} as const;

export function releaseDateLabel(date: string) {
  const [year, month, day] = date.split('-').map(Number);
  return `${year}年${month}月${day}日`;
}
