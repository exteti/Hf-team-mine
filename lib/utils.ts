import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export function calcWinrate(scrims: { result: string }[]): number {
  if (!scrims.length) return 0;
  const wins = scrims.filter((s) => s.result === 'WIN').length;
  return Math.round((wins / scrims.length) * 100);
}

export function getTopMap(scrims: { map: string; result: string }[]): string {
  const wins: Record<string, number> = {};
  scrims.filter((s) => s.result === 'WIN').forEach((s) => {
    wins[s.map] = (wins[s.map] || 0) + 1;
  });
  if (!Object.keys(wins).length) return '—';
  return Object.entries(wins).sort((a, b) => b[1] - a[1])[0][0];
}

export function getResultColor(result: string) {
  if (result === 'WIN') return 'text-green-400';
  if (result === 'LOSE') return 'text-red-400';
  return 'text-yellow-400';
}

export function getResultBg(result: string) {
  if (result === 'WIN') return 'bg-green-400/10 border-green-400/30';
  if (result === 'LOSE') return 'bg-red-400/10 border-red-400/30';
  return 'bg-yellow-400/10 border-yellow-400/30';
}
