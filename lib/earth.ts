import type { Route, Stop } from "../types/heritage";

export function earthStopUrl(stop: Stop): `https://earth.google.com/web/search/${string}` {
  return `https://earth.google.com/web/search/${stop.coords.latitude},${stop.coords.longitude}`;
}

// Paste viewer links from Google Earth's Share dialog here, keyed by route ID.
const projects: Record<string, string> = {};

export function earthUrl(route: Route, links = projects): string {
  const link = links[route.id];
  if (link?.startsWith("https://earth.google.com/")) return link;
  const first = route.stops.reduce((a, b) => a.order < b.order ? a : b);
  return earthStopUrl(first);
}
