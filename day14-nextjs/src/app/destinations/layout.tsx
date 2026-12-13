
import Link from "next/link";

export default function DestinationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-blue-100 px-8 py-4">
        <h2 className="text-xl font-bold text-blue-900">
          Explore Destinations
        </h2>

        <p className="text-sm text-gray-700">
          Discover beautiful places around the world.
        </p>

        <Link
          href="/destinations"
          className="mt-2 inline-block text-blue-700 underline"
        >
          View All Destinations
        </Link>
      </div>

      {children}
    </div>
  );
}
