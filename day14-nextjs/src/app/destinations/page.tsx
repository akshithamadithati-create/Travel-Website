
import Link from "next/link";
import { destinations } from "@/lib/destinations";

export default function DestinationsPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="mb-8 text-center text-3xl font-bold text-gray-900">
        Explore Destinations
      </h1>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {destinations.map((destination) => (
          <div
            key={destination.id}
            className="overflow-hidden rounded-xl bg-white shadow-md"
          >
            <img
              src={destination.image}
              alt={destination.name}
              className="h-52 w-full object-cover"
            />

            <div className="p-5">
              <h2 className="mb-2 text-xl font-bold text-gray-900">
                {destination.name}
              </h2>

              <p className="mb-3 text-gray-600">
                {destination.country}
              </p>

              <p className="mb-4 text-gray-700">
                {destination.description}
              </p>

              <Link
                href={`/destinations/${destination.slug}`}
                className="font-semibold text-blue-600 hover:underline"
              >
                Explore More →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
