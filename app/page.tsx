import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 px-4">
      <h1 className="text-3xl font-semibold">Task Manager</h1>
      <p className="text-gray-500 dark:text-gray-400 text-center max-w-sm">
        Organizează-ți taskurile simplu și rapid.
      </p>
      <div className="flex gap-3 mt-2">
        <Link
          href="/login"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          Login
        </Link>
        <Link
          href="/register"
          className="bg-gray-100 hover:bg-gray-200 text-gray-900 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-100 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          Creează cont
        </Link>
      </div>
    </main>
  );
}
