'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { HelmetBadge } from '@/components/HelmetBadge';
import type { Team } from '@/lib/types';
import { DISCIPLINES } from '@/lib/constants';

export default function EditTeamPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { state, dispatch } = useApp();
  const [team, setTeam] = useState<Team | null>(null);
  const [teamName, setTeamName] = useState('');
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);

  useEffect(() => {
    const foundTeam = state.teams.find((t) => t.id === params.id);
    if (foundTeam) {
      setTeam(foundTeam);
      setTeamName(foundTeam.name);
      setSelectedMembers(foundTeam.memberIds);
    } else {
      router.push('/teams');
    }
  }, [params.id, state.teams, router]);

  const toggleMember = (personId: string) => {
    setSelectedMembers((prev) =>
      prev.includes(personId)
        ? prev.filter((id) => id !== personId)
        : [...prev, personId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!teamName.trim()) {
      alert('Please enter a team name');
      return;
    }

    if (selectedMembers.length === 0) {
      alert('Please select at least one team member');
      return;
    }

    if (team) {
      const updatedTeam: Team = {
        ...team,
        name: teamName.trim(),
        memberIds: selectedMembers,
      };

      dispatch({ type: 'UPDATE_TEAM', payload: updatedTeam });
      router.push(`/teams/${team.id}`);
    }
  };

  if (!team) {
    return (
      <main className="min-h-screen p-6 max-w-md mx-auto">
        <p>Loading...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-6 pb-24 max-w-md mx-auto">
      <header className="mb-6">
        <Link href={`/teams/${team.id}`} className="text-blue-500 hover:text-blue-600 mb-4 inline-block">
          ← Back to Team
        </Link>
        <h1 className="text-3xl font-bold">Edit Team</h1>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="teamName" className="block text-sm font-medium mb-2">
            Team Name *
          </label>
          <input
            id="teamName"
            type="text"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            placeholder="Enter team name"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Select Members * ({selectedMembers.length} selected)
          </label>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {state.personnel.map((person) => {
              const disciplineLabel = DISCIPLINES.find(d => d.value === person.discipline)?.label;
              const isSelected = selectedMembers.includes(person.id);

              return (
                <button
                  key={person.id}
                  type="button"
                  onClick={() => toggleMember(person.id)}
                  className={`w-full p-3 border rounded-lg text-left ${
                    isSelected
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-300 hover:border-green-300'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-medium">{person.name}</span>
                    <HelmetBadge color={person.helmetColor} />
                  </div>
                  <p className="text-sm text-gray-600">{disciplineLabel}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            Save Changes
          </button>
        </div>
      </form>
    </main>
  );
}
