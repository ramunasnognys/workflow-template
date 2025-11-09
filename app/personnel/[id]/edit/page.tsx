'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { ConfirmDialog } from '@/components/ConfirmDialog';
import type { Discipline, HelmetColor, Personnel } from '@/lib/types';
import { DISCIPLINES, HELMET_COLORS } from '@/lib/constants';

export default function EditPersonnelPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { state, dispatch } = useApp();
  const [person, setPerson] = useState<Personnel | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [discipline, setDiscipline] = useState<Discipline>('rigger');
  const [helmetColor, setHelmetColor] = useState<HelmetColor>('white');
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  useEffect(() => {
    const foundPerson = state.personnel.find((p) => p.id === params.id);
    if (foundPerson) {
      setPerson(foundPerson);
      setName(foundPerson.name);
      setPhone(foundPerson.phone);
      setDiscipline(foundPerson.discipline);
      setHelmetColor(foundPerson.helmetColor);
    } else {
      router.push('/personnel');
    }
  }, [params.id, state.personnel, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim()) {
      alert('Please fill in all fields');
      return;
    }

    if (person) {
      const updatedPerson: Personnel = {
        ...person,
        name: name.trim(),
        phone: phone.trim(),
        discipline,
        helmetColor,
      };

      dispatch({ type: 'UPDATE_PERSONNEL', payload: updatedPerson });
      router.push('/personnel');
    }
  };

  const handleDelete = () => {
    if (person) {
      dispatch({ type: 'DELETE_PERSONNEL', payload: person.id });
      router.push('/personnel');
    }
  };

  if (!person) {
    return (
      <main className="min-h-screen p-6 max-w-md mx-auto">
        <p>Loading...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-6 pb-24 max-w-md mx-auto">
      <header className="mb-6">
        <Link href="/personnel" className="text-blue-500 hover:text-blue-600 mb-4 inline-block">
          ← Back to Personnel
        </Link>
        <h1 className="text-3xl font-bold">Edit Personnel</h1>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-2">
            Name *
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter full name"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium mb-2">
            Phone Number *
          </label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter phone number"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Discipline *</label>
          <div className="grid grid-cols-2 gap-2">
            {DISCIPLINES.map((d) => (
              <button
                key={d.value}
                type="button"
                onClick={() => setDiscipline(d.value)}
                className={`p-3 border rounded-lg text-sm font-medium ${
                  discipline === d.value
                    ? 'bg-blue-500 text-white border-blue-500'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Helmet Color *</label>
          <div className="space-y-2">
            {HELMET_COLORS.map((h) => (
              <button
                key={h.value}
                type="button"
                onClick={() => setHelmetColor(h.value)}
                className={`w-full p-3 border rounded-lg text-left flex items-center gap-2 ${
                  helmetColor === h.value
                    ? 'border-blue-500 ring-2 ring-blue-500'
                    : 'border-gray-300 hover:border-blue-300'
                }`}
              >
                <span className="text-xl">{h.emoji}</span>
                <div>
                  <div className="font-medium">{h.label}</div>
                  <div className="text-xs text-gray-500 capitalize">{h.value}</div>
                </div>
              </button>
            ))}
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
            className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Save Changes
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowDeleteDialog(true)}
          className="w-full px-4 py-3 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 border border-red-200"
        >
          Delete Personnel
        </button>
      </form>

      <ConfirmDialog
        isOpen={showDeleteDialog}
        title="Delete Personnel"
        message={`Are you sure you want to delete ${person.name}? This will also remove them from any teams.`}
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteDialog(false)}
      />
    </main>
  );
}
