
import Link from "next/link";

export default function DestinationNotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="mb-4 text-4xl font-bold text-red-600">
        404 - Destination Not Found
      </h1>

      <p className="mb-6 text-gray-700">
        Sorry, the destination you are looking for does not exist.
      </p>

      <Link
        href="/destinations"
        className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
      >
        Back to Destinations
      </Link>
    </main>
  );
}
