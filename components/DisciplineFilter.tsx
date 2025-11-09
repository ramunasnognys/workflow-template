'use client';

import type { Discipline } from '@/lib/types';
import { DISCIPLINES } from '@/lib/constants';

interface DisciplineFilterProps {
  selected: Discipline | 'all';
  onChange: (discipline: Discipline | 'all') => void;
}

export function DisciplineFilter({ selected, onChange }: DisciplineFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      <button
        onClick={() => onChange('all')}
        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
          selected === 'all'
            ? 'bg-blue-500 text-white'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
      >
        All
      </button>
      {DISCIPLINES.map((discipline) => (
        <button
          key={discipline.value}
          onClick={() => onChange(discipline.value)}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
            selected === discipline.value
              ? 'bg-blue-500 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {discipline.label}
        </button>
      ))}
    </div>
  );
}
