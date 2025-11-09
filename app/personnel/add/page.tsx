'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import type { Discipline, HelmetColor } from '@/lib/types';
import { DISCIPLINES, HELMET_COLORS } from '@/lib/constants';

export default function AddPersonnelPage() {
  const router = useRouter();
  const { dispatch } = useApp();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [discipline, setDiscipline] = useState<Discipline>('rigger');
  const [helmetColor, setHelmetColor] = useState<HelmetColor>('white');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim()) {
      alert('Please fill in all fields');
      return;
    }

    const newPerson = {
      id: Date.now().toString(),
      name: name.trim(),
      phone: phone.trim(),
      discipline,
      helmetColor,
      createdAt: new Date().toISOString(),
    };

    dispatch({ type: 'ADD_PERSONNEL', payload: newPerson });
    router.push('/personnel');
  };

  return (
    <main className="min-h-screen p-6 pb-24 max-w-md mx-auto">
      <header className="mb-6">
        <Link href="/personnel" className="text-blue-500 hover:text-blue-600 mb-4 inline-block">
          ← Back to Personnel
        </Link>
        <h1 className="text-3xl font-bold">Add Personnel</h1>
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
            Add Personnel
          </button>
        </div>
      </form>
    </main>
  );
}
