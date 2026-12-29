import { collections } from "../data/collections";
import { routes } from "../data/routes";
import type { GuideStory, Lang, Localized, Route, Stop } from "@/types/heritage";

export { collections, routes };

// Only the passport, story lookup and AI need both. Map and replay stay route-only.
export const guideGroups: { id: string; name: Localized; stops: GuideStory[] }[] = [
  ...routes, ...collections,
];
export const allStories = guideGroups.flatMap(group => group.stops);
export function getCollection(id: string) {
  return collections.find(group => group.stops.some(story => story.id === id));
}

/**
 * Stops of one route, in walking order.
 *
 * Deliberately a function rather than the module-level constant this used to
 * be: a singleton computed at import time is what tied every screen to a single
 * destination.
 */
export function getStops(routeId: string): Stop[] {
  const route = getRoute(routeId);
  return route ? [...route.stops].sort((a, b) => a.order - b.order) : [];
}

export function getRoute(routeId: string): Route | undefined {
  return routes.find((route) => route.id === routeId);
}

/** Stop ids are globally unique, so this needs no route to disambiguate. */
export function getStop(stopId: string): GuideStory | undefined {
  return allStories.find(story => story.id === stopId);
}

/** The destination a stop belongs to — for lock-screen metadata and the guide. */
export function getRouteOfStop(stopId: string): Route | undefined {
  return routes.find((route) => route.stops.some((stop) => stop.id === stopId));
}

export function t(value: Localized, lang: Lang): string {
  return value[lang];
}

/** Stamps earned on one route, out of that route's stops. */
export function routeProgress(routeId: string, stampedIds: string[]): {
  earned: number;
  total: number;
} {
  const stops = getStops(routeId);
  return {
    earned: stops.filter((stop) => stampedIds.includes(stop.id)).length,
    total: stops.length,
  };
}
