import { NextRequest, NextResponse } from "next/server";

const hotels = [
  { id: 1, name: "Taj Hotel", city: "Hyderabad", price: 5000 },
  { id: 2, name: "Grand Palace", city: "Hyderabad", price: 3500 },
  { id: 3, name: "Ocean View", city: "Goa", price: 4000 },
  { id: 4, name: "Mountain Stay", city: "Manali", price: 3000 },
  { id: 5, name: "Royal Residency", city: "Jaipur", price: 2500 },
  { id: 6, name: "City Comfort", city: "Bengaluru", price: 4500 },
];

export async function GET(request: NextRequest) {
      const partnerApiKey = process.env.PARTNER_API_KEY;
      console.log("API key loaded:", Boolean(partnerApiKey));

  if (!partnerApiKey) {
    return NextResponse.json(
      { message: "Server API key is missing." },
      { status: 500 }
    );
  }
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Fail approximately 1 in 5 requests
  if (Math.random() < 0.2) {
    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }

  const { searchParams } = new URL(request.url);

  const city = searchParams.get("city");
  const maxPrice = searchParams.get("maxPrice");

  let filteredHotels = hotels;

  if (city) {
    filteredHotels = filteredHotels.filter((hotel) =>
      hotel.city.toLowerCase().includes(city.toLowerCase())
    );
  }

  if (maxPrice) {
    filteredHotels = filteredHotels.filter(
      (hotel) => hotel.price <= Number(maxPrice)
    );
  }

  return NextResponse.json(filteredHotels);
}