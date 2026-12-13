
export const revalidate = 60;

export default function HotelsPage() {
  const hotelPrice = 5000;

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-6 shadow-md">
        <h1 className="mb-4 text-3xl font-bold text-gray-900">
          Today's Hotel Price
        </h1>

        <p className="mb-3 text-lg text-gray-700">
          Standard Hotel Room
        </p>

        <p className="text-2xl font-bold text-green-600">
          ₹{hotelPrice.toLocaleString("en-IN")}
        </p>

        <p className="mt-4 text-sm text-gray-500">
          This page is configured to revalidate every 60 seconds.
        </p>
      </div>
    </main>
  );
}
