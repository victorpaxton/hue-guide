import type { Route, Stop } from "../types/heritage";

function escapeXml(text: string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function point(stop: Stop) {
  return `${stop.coords.longitude},${stop.coords.latitude},0`;
}

export function routeKml(route: Route) {
  const stops = [...route.stops].sort((a, b) => a.order - b.order);
  const pins = stops.map(stop => {
    const { name, summary, coords, order, id } = stop;
    const description = `<b>${escapeXml(name.en)}</b><p>${escapeXml(summary.vi)}</p><p>${escapeXml(summary.en)}</p>`
      + `<a href="https://hue-guide.netlify.app/stop/${id}">Hue Guide · Nghe câu chuyện / Listen</a>`;
    return `    <Placemark>
      <name>${order}. ${escapeXml(name.vi)}</name>
      <description>${escapeXml(description)}</description>
      <LookAt><longitude>${coords.longitude}</longitude><latitude>${coords.latitude}</latitude><tilt>55</tilt><range>240</range></LookAt>
      <Point><coordinates>${point(stop)}</coordinates></Point>
    </Placemark>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>Hue Guide · ${escapeXml(route.name.vi)} / ${escapeXml(route.name.en)}</name>
${pins.join("\n")}
    <Placemark>
      <name>Thứ tự tham quan / Stop sequence</name>
      <description>Sơ đồ minh họa, không dùng để chỉ đường. / Illustrative only, not for navigation.</description>
      <Style><LineStyle><color>ff2d349d</color><width>4</width></LineStyle></Style>
      <LineString><tessellate>1</tessellate><coordinates>${stops.map(point).join(" ")}</coordinates></LineString>
    </Placemark>
  </Document>
</kml>
`;
}
