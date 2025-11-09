'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { HelmetBadge } from '@/components/HelmetBadge';
import { DISCIPLINES } from '@/lib/constants';

export default function AddTeamPage() {
  const router = useRouter();
  const { state, dispatch } = useApp();
  const [teamName, setTeamName] = useState('');
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);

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

    const newTeam = {
      id: Date.now().toString(),
      name: teamName.trim(),
      memberIds: selectedMembers,
      createdAt: new Date().toISOString(),
    };

    dispatch({ type: 'ADD_TEAM', payload: newTeam });
    router.push('/teams');
  };

  if (state.personnel.length === 0) {
    return (
      <main className="min-h-screen p-6 pb-24 max-w-md mx-auto">
        <header className="mb-6">
          <Link href="/teams" className="text-blue-500 hover:text-blue-600 mb-4 inline-block">
            ← Back to Teams
          </Link>
          <h1 className="text-3xl font-bold">Create Team</h1>
        </header>
        <div className="text-center py-12">
          <p className="text-gray-600 mb-6">You need to add personnel before creating teams.</p>
          <Link
            href="/personnel/add"
            className="inline-block px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Add Personnel
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-6 pb-24 max-w-md mx-auto">
      <header className="mb-6">
        <Link href="/teams" className="text-blue-500 hover:text-blue-600 mb-4 inline-block">
          ← Back to Teams
        </Link>
        <h1 className="text-3xl font-bold">Create Team</h1>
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
            Create Team
          </button>
        </div>
      </form>
    </main>
  );
}
