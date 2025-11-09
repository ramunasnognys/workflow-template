'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { PersonnelCard } from '@/components/PersonnelCard';
import { SearchBar } from '@/components/SearchBar';
import { DisciplineFilter } from '@/components/DisciplineFilter';
import { EmptyState } from '@/components/EmptyState';
import type { Discipline } from '@/lib/types';

export default function PersonnelPage() {
  const { state } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDiscipline, setSelectedDiscipline] = useState<Discipline | 'all'>('all');

  const filteredPersonnel = useMemo(() => {
    return state.personnel.filter((person) => {
      const matchesSearch = person.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDiscipline = selectedDiscipline === 'all' || person.discipline === selectedDiscipline;
      return matchesSearch && matchesDiscipline;
    });
  }, [state.personnel, searchTerm, selectedDiscipline]);

  return (
    <main className="min-h-screen p-6 pb-24 max-w-md mx-auto">
      <header className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <Link href="/" className="text-blue-500 hover:text-blue-600">
            ← Back
          </Link>
          <Link
            href="/personnel/add"
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            + Add Personnel
          </Link>
        </div>
        <h1 className="text-3xl font-bold mb-2">Personnel</h1>
        <p className="text-gray-600">{state.personnel.length} total contacts</p>
      </header>

      <div className="space-y-4 mb-6">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search by name..."
        />
        <DisciplineFilter
          selected={selectedDiscipline}
          onChange={setSelectedDiscipline}
        />
      </div>

      {filteredPersonnel.length === 0 ? (
        <EmptyState
          title={searchTerm || selectedDiscipline !== 'all' ? 'No matches found' : 'No personnel yet'}
          description={
            searchTerm || selectedDiscipline !== 'all'
              ? 'Try adjusting your search or filters'
              : 'Add your first team member to get started'
          }
          actionLabel={!searchTerm && selectedDiscipline === 'all' ? 'Add Personnel' : undefined}
          actionHref="/personnel/add"
        />
      ) : (
        <div className="space-y-3">
          {filteredPersonnel.map((person) => (
            <PersonnelCard key={person.id} person={person} />
          ))}
        </div>
      )}
    </main>
  );
}
