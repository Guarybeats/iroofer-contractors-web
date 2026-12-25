// GET /api/roof-measure?address=...&city=...&zip=...
// Looks up a roof from Google: Geocoding API (address -> lat/lng) and
// Solar API buildingInsights (roof segment areas + pitch). The Google key stays
// on the server (Cloudflare Pages env var / secret GOOGLE_MAPS_API_KEY).
// With no key, no match, or any Google error, it returns { ok:false } and the
// estimator shows "we'll measure on site". It never returns made-up numbers.
// Satellite imagery is proxied by /api/roof-satellite so the key is not exposed.

const M2_TO_SQFT = 10.7639104;
const json = (body, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function onRequest({ request, env }) {
  if (request.method !== "GET") return json({ ok: false, reason: "method" }, 405);
  const url = new URL(request.url);
  const address = (url.searchParams.get("address") || "").trim().slice(0, 160);
  const city = (url.searchParams.get("city") || "").trim().slice(0, 80);
  const zip = (url.searchParams.get("zip") || "").trim().slice(0, 10);
  if (address.length < 5) return json({ ok: false, reason: "address" }, 400);

  const key = env && env.GOOGLE_MAPS_API_KEY;
  if (!key) return json({ ok: false, reason: "not_configured" });

  try {
    const full = [address, city, zip ? `GA ${zip}` : "GA"].filter(Boolean).join(", ");
    const gRes = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(full)}&components=country:US&key=${encodeURIComponent(key)}`
    );
    const g = await gRes.json().catch(() => ({}));
    const hit = g && g.status === "OK" && Array.isArray(g.results) ? g.results[0] : null;
    const loc = hit && hit.geometry && hit.geometry.location;
    if (!loc || typeof loc.lat !== "number" || typeof loc.lng !== "number") {
      return json({ ok: false, reason: "address_not_found" });
    }

    const out = {
      ok: true,
      formattedAddress: hit.formatted_address || full,
      lat: loc.lat,
      lng: loc.lng,
      satelliteUrl: `/api/roof-satellite?lat=${loc.lat}&lng=${loc.lng}`,
      roof: null,
    };

    const sRes = await fetch(
      `https://solar.googleapis.com/v1/buildingInsights:findClosest?location.latitude=${loc.lat}&location.longitude=${loc.lng}&requiredQuality=BASE&key=${encodeURIComponent(key)}`
    );
    if (sRes.ok) {
      const s = await sRes.json().catch(() => null);
      const sp = s && s.solarPotential;
      const segs = sp && Array.isArray(sp.roofSegmentStats) ? sp.roofSegmentStats : [];
      const wholeM2 = sp && sp.wholeRoofStats && Number(sp.wholeRoofStats.areaMeters2);
      const segM2 = segs.reduce((n, x) => n + (Number(x && x.stats && x.stats.areaMeters2) || 0), 0);
      const areaM2 = wholeM2 > 0 ? wholeM2 : segM2;
      if (areaM2 > 0) {
        // Predominant pitch = pitch of the largest segment, in degrees.
        let pitch = null;
        let best = -1;
        for (const x of segs) {
          const a = Number(x && x.stats && x.stats.areaMeters2) || 0;
          if (a > best && typeof x.pitchDegrees === "number") {
            best = a;
            pitch = x.pitchDegrees;
          }
        }
        const sqft = Math.round(areaM2 * M2_TO_SQFT);
        out.roof = {
          areaSqFt: sqft,
          squares: Math.round((sqft / 100) * 10) / 10,
          pitchDegrees: pitch == null ? null : Math.round(pitch),
          segments: segs.length,
          imageryDate: s.imageryDate
            ? [s.imageryDate.year, s.imageryDate.month, s.imageryDate.day].filter(Boolean).join("-")
            : null,
          imageryQuality: s.imageryQuality || null,
        };
      }
    }
    return json(out);
  } catch (err) {
    return json({ ok: false, reason: "lookup_failed" });
  }
}
