'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { PersonnelCard } from '@/components/PersonnelCard';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import type { Team } from '@/lib/types';

export default function TeamDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { state, dispatch } = useApp();
  const [team, setTeam] = useState<Team | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  useEffect(() => {
    const foundTeam = state.teams.find((t) => t.id === params.id);
    if (foundTeam) {
      setTeam(foundTeam);
    } else {
      router.push('/teams');
    }
  }, [params.id, state.teams, router]);

  const handleDelete = () => {
    if (team) {
      dispatch({ type: 'DELETE_TEAM', payload: team.id });
      router.push('/teams');
    }
  };

  if (!team) {
    return (
      <main className="min-h-screen p-6 max-w-md mx-auto">
        <p>Loading...</p>
      </main>
    );
  }

  const members = state.personnel.filter((p) => team.memberIds.includes(p.id));

  return (
    <main className="min-h-screen p-6 pb-24 max-w-md mx-auto">
      <header className="mb-6">
        <Link href="/teams" className="text-blue-500 hover:text-blue-600 mb-4 inline-block">
          ← Back to Teams
        </Link>
        <div className="flex justify-between items-start mb-2">
          <h1 className="text-3xl font-bold">{team.name}</h1>
          <Link
            href={`/teams/${team.id}/edit`}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            Edit
          </Link>
        </div>
        <p className="text-gray-600">
          {members.length} {members.length === 1 ? 'member' : 'members'}
        </p>
      </header>

      {members.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 mb-6">No members in this team yet.</p>
          <Link
            href={`/teams/${team.id}/edit`}
            className="inline-block px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            Add Members
          </Link>
        </div>
      ) : (
        <div className="space-y-3 mb-6">
          {members.map((person) => (
            <PersonnelCard key={person.id} person={person} />
          ))}
        </div>
      )}

      <button
        onClick={() => setShowDeleteDialog(true)}
        className="w-full px-4 py-3 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 border border-red-200"
      >
        Delete Team
      </button>

      <ConfirmDialog
        isOpen={showDeleteDialog}
        title="Delete Team"
        message={`Are you sure you want to delete ${team.name}? Members will not be deleted.`}
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteDialog(false)}
      />
    </main>
  );
}
