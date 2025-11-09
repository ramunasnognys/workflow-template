'use client';

import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { TeamCard } from '@/components/TeamCard';
import { EmptyState } from '@/components/EmptyState';

export default function TeamsPage() {
  const { state } = useApp();

  return (
    <main className="min-h-screen p-6 pb-24 max-w-md mx-auto">
      <header className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <Link href="/" className="text-blue-500 hover:text-blue-600">
            ← Back
          </Link>
          <Link
            href="/teams/add"
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            + Create Team
          </Link>
        </div>
        <h1 className="text-3xl font-bold mb-2">Teams</h1>
        <p className="text-gray-600">{state.teams.length} total teams</p>
      </header>

      {state.teams.length === 0 ? (
        <EmptyState
          title="No teams yet"
          description="Create your first team to organize your crew"
          actionLabel="Create Team"
          actionHref="/teams/add"
        />
      ) : (
        <div className="space-y-3">
          {state.teams.map((team) => (
            <TeamCard key={team.id} team={team} personnel={state.personnel} />
          ))}
        </div>
      )}
    </main>
  );
}
