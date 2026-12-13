
import destinationsData from "../data/destinations.json";
import type { Destination } from "../types/destination";

export const destinations: Destination[] = destinationsData;

export function getDestinationBySlug(slug: string) {
  return destinations.find(
    (destination) => destination.slug === slug
  );
}
