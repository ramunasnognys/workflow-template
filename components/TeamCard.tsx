import Link from 'next/link';
import type { Team, Personnel } from '@/lib/types';

interface TeamCardProps {
  team: Team;
  personnel: Personnel[];
}

export function TeamCard({ team, personnel }: TeamCardProps) {
  const members = personnel.filter((p) => team.memberIds.includes(p.id));

  return (
    <Link
      href={`/teams/${team.id}`}
      className="block p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900">{team.name}</h3>
        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
          {members.length} {members.length === 1 ? 'member' : 'members'}
        </span>
      </div>
      {members.length > 0 ? (
        <div className="space-y-1">
          {members.map((member) => (
            <p key={member.id} className="text-sm text-gray-600">
              • {member.name}
            </p>
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-400 italic">No members</p>
      )}
    </Link>
  );
}
