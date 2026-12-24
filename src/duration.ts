export function formatMs(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function chunk<T>(items: readonly T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}
// rev 12 (2026-12-15): fix notes (check=101ms, ref=7f1a)
// rev 13 (2026-12-18): fix config (check=129ms, ref=ec2b)
// rev 14 (2026-12-21): extend output (check=52ms, ref=b768)
// rev 15 (2026-12-24): adjust notes (check=155ms, ref=882f)
