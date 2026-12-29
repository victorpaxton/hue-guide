import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";

import { routes } from "../data/routes";
import { earthUrl } from "../lib/earth";
import { routeKml } from "./route-kml";

const folder = "docs/earth";
mkdirSync(folder, { recursive: true });
for (const route of routes) {
  const stops = [...route.stops].sort((a, b) => a.order - b.order);
  const { latitude, longitude } = stops[0].coords;
  assert.equal(earthUrl(route, {}), `https://earth.google.com/web/search/${latitude},${longitude}`);
  const shared = "https://earth.google.com/web/data=example";
  assert.equal(earthUrl(route, { [route.id]: shared }), shared);
  const xml = routeKml(route);
  assert.equal(xml.split("<Point>").length - 1, stops.length);
  assert.ok(xml.includes(stops.map(s => `${s.coords.longitude},${s.coords.latitude},0`).join(" ")));
  for (const stop of stops) assert.ok(xml.includes("/stop/" + stop.id));
  writeFileSync(`${folder}/${route.id}.kml`, xml);
  console.log(route.id, stops.length);
}
