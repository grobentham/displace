(function (root) {
  "use strict";

  function onTick(price, tick) {
    if (!(Number.isFinite(price) && price > 0 && Number.isFinite(tick) && tick > 0)) return false;
    const ticks = price / tick;
    return Number.isSafeInteger(Math.round(ticks)) && Math.abs(ticks - Math.round(ticks)) <= 1e-8;
  }

  function stopRisk(entry, stop, pointValue, roundTripCost) {
    if (![entry, stop, pointValue, roundTripCost].every(Number.isFinite) || entry <= 0 || stop <= 0 ||
        entry === stop || pointValue <= 0 || roundTripCost < 0) return null;
    return Math.abs(entry - stop) * pointValue + roundTripCost;
  }

  function maxUnits(perUnit, limit, cap = Number.MAX_SAFE_INTEGER) {
    if (![perUnit, limit].every(Number.isFinite) || !(perUnit > 0) || !(limit > 0) ||
        !Number.isSafeInteger(cap) || cap <= 0) return 0;
    const units = Math.min(cap, Math.floor(limit / perUnit));
    // Leave headroom at the limit. Prop accounts may pause or fail on the exact boundary.
    return Math.max(0, units - (units * perUnit >= limit - 1e-8 ? 1 : 0));
  }

  const api = { onTick, stopRisk, maxUnits };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.DisplaceTradeRisk = api;
})(globalThis);
