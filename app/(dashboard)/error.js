"use client";

export default function Error({ reset }) {
  return (
    <div className="rounded-xl border border-red-200 bg-white p-8 text-center dark:border-red-900 dark:bg-gray-800">
      <h1 className="text-xl font-semibold text-red-600">Something went wrong</h1>
      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
        The dashboard could not be loaded.
      </p>
      <button
        onClick={reset}
        className="mt-5 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
      >
        Try again
      </button>
    </div>
  );
}
