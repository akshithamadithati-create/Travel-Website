
export default function Loading() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-6 shadow-md">
        <h2 className="mb-5 text-2xl font-bold">
          Loading Destination...
        </h2>

        <div className="h-80 w-full animate-pulse rounded-lg bg-gray-300" />

        <div className="mt-5 h-5 w-1/3 animate-pulse rounded bg-gray-300" />

        <div className="mt-4 h-4 w-2/3 animate-pulse rounded bg-gray-200" />

        <p className="mt-5 text-gray-600">
          Please wait while we load destination details.
        </p>
      </div>
    </main>
  );
}
