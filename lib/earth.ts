import type { Route } from "../types/heritage";

// Paste viewer links from Google Earth's Share dialog here, keyed by route ID.
const projects: Record<string, string> = {};

export function earthUrl(route: Route, links = projects): string {
  const link = links[route.id];
  if (link?.startsWith("https://earth.google.com/")) return link;
  const first = route.stops.reduce((a, b) => a.order < b.order ? a : b);
  return `https://earth.google.com/web/search/${first.coords.latitude},${first.coords.longitude}`;
}
