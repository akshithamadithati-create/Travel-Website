"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

interface Hotel {
  id: number;
  name: string;
  city: string;
  price: number;
}

async function fetchHotels(city: string, maxPrice: string) {
  const params = new URLSearchParams();

  if (city) params.set("city", city);
  if (maxPrice) params.set("maxPrice", maxPrice);

  const response = await fetch(`/api/hotels?${params.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to fetch hotels. Please try again.");
  }

  return response.json() as Promise<Hotel[]>;
}

export default function HotelsPage() {
  const [city, setCity] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const {
    data: hotels,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["hotels", city, maxPrice],
    queryFn: () => fetchHotels(city, maxPrice),
    staleTime: 60 * 1000,
  });

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-3xl font-bold text-gray-900">
          Hotel Search
        </h1>

        <div className="mb-8 flex flex-col gap-4 rounded-xl bg-white p-6 shadow-md sm:flex-row">
          <input
            type="text"
            placeholder="Enter city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 rounded-lg border border-gray-300 p-3"
          />

          <input
            type="number"
            placeholder="Maximum price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="flex-1 rounded-lg border border-gray-300 p-3"
          />
        </div>

        {isLoading && (
          <p className="text-lg text-blue-600">
            Loading hotels...
          </p>
        )}

        {isError && (
          <div className="rounded-lg bg-red-100 p-5 text-red-700">
            <p>{error.message}</p>

            <button
              onClick={() => refetch()}
              className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-white"
            >
              Retry
            </button>
          </div>
        )}

        {!isLoading && !isError && hotels?.length === 0 && (
          <p className="rounded-lg bg-yellow-100 p-5 text-yellow-800">
            No hotels found. Try different search filters.
          </p>
        )}

        {!isLoading && !isError && hotels && hotels.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2">
            {hotels.map((hotel) => (
              <div
                key={hotel.id}
                className="rounded-xl bg-white p-5 shadow-md"
              >
                <h2 className="text-xl font-bold text-gray-900">
                  {hotel.name}
                </h2>

                <p className="mt-2 text-gray-600">
                  City: {hotel.city}
                </p>

                <p className="mt-2 text-lg font-semibold text-green-700">
                  ₹{hotel.price.toLocaleString("en-IN")}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}