import type { HelmetColor } from '@/lib/types';
import { HELMET_COLORS } from '@/lib/constants';

interface HelmetBadgeProps {
  color: HelmetColor;
  showLabel?: boolean;
}

export function HelmetBadge({ color, showLabel = false }: HelmetBadgeProps) {
  const helmetInfo = HELMET_COLORS.find(h => h.value === color);
  if (!helmetInfo) return null;

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${helmetInfo.color}`}>
      <span>{helmetInfo.emoji}</span>
      {showLabel && <span>{helmetInfo.label}</span>}
    </span>
  );
}
