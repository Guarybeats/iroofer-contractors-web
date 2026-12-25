// Estimator price settings. PRICES ARE OFF.
//
// ESTIMATOR_SHOW_PRICES stays false until the owner supplies real pricing and
// approves showing prices (standing rule: no visible dollar prices on the site).
// Every price value is intentionally EMPTY. Do not commit example numbers.
//
// When turned on, the result screen would show, per chosen tier:
//   roof squares (from the satellite measurement) x price per square
//   + steep-pitch adder, extra-story adder, second-layer tear-off adder (when they apply)
// If the satellite measurement is missing, or the tier's price per square is
// empty, no price is shown.

export const ESTIMATOR_SHOW_PRICES = false;

// Price per roofing square (100 sq ft), by tier. Empty until supplied.
export const PRICE_PER_SQUARE = {
  good: "",
  better: "",
  best: "",
};

// Optional adders. Empty until supplied. Units to be confirmed by the owner
// (per square or flat), so nothing is calculated until then.
export const PRICE_ADDERS = {
  steepPitch: "",
  extraStories: "",
  secondLayerTearOff: "",
};

const num = (v) => {
  const n = typeof v === "number" ? v : parseFloat(String(v || "").replace(/[^\d.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
};

/**
 * Returns { low?, amount } only when prices are enabled, the tier has a real
 * price per square, and a measured roof size exists. Otherwise null.
 */
export function estimateForTier(tier, squares, answers = {}) {
  if (!ESTIMATOR_SHOW_PRICES) return null;
  const pps = num(PRICE_PER_SQUARE[tier]);
  const sq = num(squares);
  if (!pps || !sq) return null;
  let amount = sq * pps;
  const steep = num(PRICE_ADDERS.steepPitch);
  const stories = num(PRICE_ADDERS.extraStories);
  // Adder units are not defined yet; refuse to guess.
  if ((steep && answers.pitch === "1steep") || (stories && answers.pitch === "2plus")) return null;
  return { amount: Math.round(amount) };
}
