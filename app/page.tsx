import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen p-6 pb-24 max-w-md mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Personnel Manager</h1>
        <p className="text-gray-600">Manage your team contacts and crews</p>
      </header>

      <div className="space-y-4">
        <Link
          href="/personnel"
          className="block p-6 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          <h2 className="text-xl font-semibold mb-2">📋 Personnel</h2>
          <p className="text-blue-100">View and manage all personnel contacts</p>
        </Link>

        <Link
          href="/teams"
          className="block p-6 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
        >
          <h2 className="text-xl font-semibold mb-2">👥 Teams</h2>
          <p className="text-green-100">Create and manage work teams</p>
        </Link>
      </div>
    </main>
  );
}
