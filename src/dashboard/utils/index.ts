export function truncateTitle(title: string, max = 48): string {
  const t = title.trim();
  return t.length <= max ? t : `${t.slice(0, max)}…`;
}
