// GET /api/roof-satellite?lat=..&lng=..
// Proxies a Google Maps Static API satellite image so GOOGLE_MAPS_API_KEY stays
// server-side. Returns 404 when no key is configured or Google returns an error.

export async function onRequest({ request, env }) {
  if (request.method !== "GET") return new Response("Method not allowed", { status: 405 });
  const key = env && env.GOOGLE_MAPS_API_KEY;
  if (!key) return new Response("Not configured", { status: 404 });
  const url = new URL(request.url);
  const lat = Number(url.searchParams.get("lat"));
  const lng = Number(url.searchParams.get("lng"));
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
    return new Response("Bad coordinates", { status: 400 });
  }
  const src =
    "https://maps.googleapis.com/maps/api/staticmap?center=" + lat + "," + lng +
    "&zoom=20&size=640x400&scale=2&maptype=satellite&key=" + encodeURIComponent(key);
  try {
    const r = await fetch(src);
    if (!r.ok) return new Response("Imagery unavailable", { status: 404 });
    return new Response(r.body, {
      status: 200,
      headers: {
        "Content-Type": r.headers.get("Content-Type") || "image/png",
        "Cache-Control": "public, max-age=86400",
      },
    });
  } catch {
    return new Response("Imagery unavailable", { status: 404 });
  }
}
