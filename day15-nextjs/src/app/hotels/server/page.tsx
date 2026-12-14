
interface Hotel {
  id: number;
  name: string;
  city: string;
  price: number;
}

async function getHotels(): Promise<Hotel[]> {
  const response = await fetch("http://localhost:3000/api/hotels", {
    next: {
      revalidate: 60,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch hotels");
  }

  return response.json();
}

export default async function ServerHotelsPage() {
  const hotels = await getHotels();

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-3xl font-bold">
          Hotels - Server Component
        </h1>

        <div className="grid gap-4 sm:grid-cols-2">
          {hotels.map((hotel) => (
            <div
              key={hotel.id}
              className="rounded-xl bg-white p-5 shadow-md"
            >
              <h2 className="text-xl font-bold">{hotel.name}</h2>
              <p className="mt-2 text-gray-600">
                City: {hotel.city}
              </p>
              <p className="mt-2 font-semibold text-green-700">
                ₹{hotel.price.toLocaleString("en-IN")}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-6 text-sm text-gray-500">
          This Server Component fetches hotel data with 60-second revalidation.
        </p>
      </div>
    </main>
  );
}
