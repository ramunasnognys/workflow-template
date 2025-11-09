import Link from 'next/link';
import type { Personnel } from '@/lib/types';
import { HelmetBadge } from './HelmetBadge';
import { DISCIPLINES } from '@/lib/constants';

interface PersonnelCardProps {
  person: Personnel;
}

export function PersonnelCard({ person }: PersonnelCardProps) {
  const disciplineLabel = DISCIPLINES.find(d => d.value === person.discipline)?.label || person.discipline;

  return (
    <Link
      href={`/personnel/${person.id}/edit`}
      className="block p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold text-gray-900">{person.name}</h3>
        <HelmetBadge color={person.helmetColor} />
      </div>
      <p className="text-gray-600 mb-1">📞 {person.phone}</p>
      <p className="text-sm text-gray-500">🔧 {disciplineLabel}</p>
    </Link>
  );
}
