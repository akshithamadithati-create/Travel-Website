
import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";

import {
  destinations,
  getDestinationBySlug,
} from "@/lib/destinations";

import WishlistButton from "@/components/WishlistButton";

interface DestinationDetailsProps {
  params: Promise<{ slug: string }>;
}

// Generate static pages for all destinations
export function generateStaticParams() {
  return destinations.map((destination) => ({
    slug: destination.slug,
  }));
}

// Generate a dynamic title and description for each destination
export async function generateMetadata({
  params,
}: DestinationDetailsProps): Promise<Metadata> {
  const { slug } = await params;

  const destination = getDestinationBySlug(slug);

  if (!destination) {
    return {
      title: "Destination Not Found | Travel Explorer",
    };
  }

  return {
    title: `${destination.name} | Travel Explorer`,
    description: destination.description,
  };
}

// Destination details page
export default async function DestinationDetails({
  params,
}: DestinationDetailsProps) {
  const { slug } = await params;
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const destination = getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-6 shadow-md">
        <h1 className="mb-5 text-3xl font-bold">
          {destination.name}
        </h1>

        <Image
          src={destination.image}
          alt={destination.name}
          width={1000}
          height={500}
          className="mb-5 h-80 w-full rounded-lg object-cover"
        />

        <p className="mb-3 text-lg">
          Country: {destination.country}
        </p>

        <p className="text-gray-700">
          {destination.description}
        </p>

        <WishlistButton slug={slug} />
      </div>
    </main>
  );
}
