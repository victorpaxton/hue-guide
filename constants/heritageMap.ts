import type { ExpressionSpecification, LayerSpecification, StyleSpecification } from "maplibre-gl";

import { colors } from "@/constants/theme";

const { map, neutral } = colors;
const source = "openmaptiles";
const rounded = { "line-cap": "round", "line-join": "round" } as const;

// Draw bridge decks after ordinary paths so crossings stay visible over water.
function road(id: string, classes: string[], width: number, bridge = false) {
  return {
    id,
    source,
    type: "line",
    "source-layer": "transportation",
    filter: [
      "all",
      ["==", ["geometry-type"], "LineString"],
      ["match", ["get", "class"], classes, true, false],
      [bridge ? "==" : "!=", ["get", "brunnel"], "bridge"],
      ["!=", ["get", "brunnel"], "tunnel"],
    ],
    layout: rounded,
    paint: {
      "line-color": neutral.onDark,
      "line-width": [
        "interpolate",
        ["exponential", 1.5],
        ["zoom"],
        10,
        0.4,
        15,
        width,
        19,
        width * 5,
      ],
    },
  } satisfies LayerSpecification;
}

const major = ["motorway", "trunk", "primary", "secondary", "tertiary"];
const minor = ["minor", "service", "track", "unclassified", "residential"];
const names = [
  "coalesce",
  ["get", "name:vi"],
  ["get", "name"],
  ["get", "name:latin"],
  "",
] satisfies ExpressionSpecification;
const labelPaint = {
  "text-color": neutral.textPrimary,
  "text-halo-color": neutral.background,
  "text-halo-width": 1.5,
};

// Only raise mapped structures with height data. Keep the flat footprints
// beneath them, including buildings with no usable height.
export const tourBuildings = {
  id: "tour-buildings",
  source,
  type: "fill-extrusion",
  "source-layer": "building",
  minzoom: 14,
  filter: ["all", ["has", "render_height"], ["!=", ["get", "hide_3d"], true]],
  paint: {
    "fill-extrusion-color": map.sandstone,
    "fill-extrusion-height": ["to-number", ["get", "render_height"], 0],
    "fill-extrusion-base": ["to-number", ["get", "render_min_height"], 0],
    "fill-extrusion-opacity": 0.89,
  },
} satisfies LayerSpecification;

// The style ships with the app. OpenFreeMap still supplies tiles, attribution and
// Vietnamese-capable glyphs. Keep local names so visitors can match street signs.
export const heritageMap = {
  version: 8,
  name: "Huế Heritage",
  sources: { [source]: { type: "vector", url: "https://tiles.openfreemap.org/planet" } },
  glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
  layers: [
    { id: "paper", type: "background", paint: { "background-color": map.land } },
    {
      id: "greenery",
      source,
      type: "fill",
      "source-layer": "landcover",
      filter: ["in", "class", "wood", "grass", "farmland"],
      paint: { "fill-color": ["match", ["get", "class"], "wood", map.grove, map.garden] },
    },
    {
      id: "gardens",
      source,
      type: "fill",
      "source-layer": "landuse",
      filter: [
        "in",
        "class",
        "garden",
        "park",
        "grass",
        "cemetery",
        "recreation_ground",
        "village_green",
      ],
      paint: { "fill-color": map.garden },
    },
    {
      id: "parks",
      source,
      type: "fill",
      "source-layer": "park",
      paint: { "fill-color": map.garden, "fill-opacity": 0.65 },
    },
    {
      id: "canals",
      source,
      type: "line",
      "source-layer": "waterway",
      filter: ["!=", "brunnel", "tunnel"],
      paint: {
        "line-color": map.water,
        "line-width": ["interpolate", ["linear"], ["zoom"], 12, 1, 18, 5],
      },
    },
    {
      id: "water",
      source,
      type: "fill",
      "source-layer": "water",
      paint: { "fill-color": map.water },
    },
    {
      id: "buildings",
      source,
      type: "fill",
      "source-layer": "building",
      minzoom: 13,
      paint: {
        "fill-color": map.sandstone,
        "fill-outline-color": map.stoneEdge,
        "fill-opacity": ["interpolate", ["linear"], ["zoom"], 13, 0, 16, 1],
      },
    },
    {
      id: "paths",
      source,
      type: "line",
      "source-layer": "transportation",
      minzoom: 14,
      filter: ["all", ["==", "class", "path"], ["!=", "brunnel", "tunnel"]],
      layout: rounded,
      paint: {
        "line-color": map.path,
        "line-opacity": 0.55,
        "line-width": ["interpolate", ["linear"], ["zoom"], 14, 0.5, 17, 1.6, 20, 4],
      },
    },
    road("lanes", minor, 2.5),
    road("avenues", major, 5),
    road("bridges", [...major, ...minor, "path"], 4, true),
    {
      id: "street-names",
      source,
      type: "symbol",
      "source-layer": "transportation_name",
      minzoom: 13,
      filter: [
        "any",
        ["in", "class", ...major],
        ["all", ["in", "class", ...minor], ["has", "name"]],
      ],
      layout: {
        "symbol-placement": "line",
        "symbol-spacing": 350,
        "text-field": names,
        "text-font": ["Noto Sans Regular"],
        "text-size": ["interpolate", ["linear"], ["zoom"], 13, 11, 17, 14],
        "text-padding": 6,
      },
      paint: labelPaint,
    },
    {
      id: "water-names",
      source,
      type: "symbol",
      "source-layer": "water_name",
      layout: {
        "text-field": names,
        "text-font": ["Noto Sans Italic"],
        "text-size": 13,
        "text-letter-spacing": 0.08,
        "text-padding": 8,
      },
      paint: { ...labelPaint, "text-color": map.waterInk, "text-halo-color": map.water },
    },
    {
      id: "places",
      source,
      type: "symbol",
      "source-layer": "place",
      maxzoom: 15,
      filter: ["in", "class", "city", "town", "village", "suburb"],
      layout: {
        "text-field": names,
        "text-font": ["Noto Sans Bold"],
        "text-size": 14,
        "text-padding": 14,
      },
      paint: labelPaint,
    },
    {
      id: "landmarks",
      source,
      type: "symbol",
      "source-layer": "poi",
      minzoom: 16,
      filter: ["in", "class", "museum", "monument", "place_of_worship", "castle", "memorial"],
      layout: {
        "text-field": names,
        "text-font": ["Noto Sans Bold"],
        "text-size": 12,
        "text-max-width": 10,
        "text-padding": 12,
      },
      paint: labelPaint,
    },
  ],
} satisfies StyleSpecification;
