export const fmtDuration = (minutes: number): string => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m > 0 ? m + 'm' : ''}`.trim() : `${m}m`;
};

export const fmtSeconds = (seconds: number): string => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
};

export const fmtPrice = (price: number): string => (price === 0 ? 'Free' : `$${price.toFixed(2)}`);

export const fmtStudents = (n: number): string =>
  n >= 1000 ? `${(n / 1000).toFixed(0)}K` : String(n);

export const fmtDate = (iso: string): string =>
  new Date(iso).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

export const calcDiscount = (original: number, current: number): number =>
  Math.round(((original - current) / original) * 100);
