import test from "node:test";
import assert from "node:assert/strict";
import { SAFE_ZONE_SPECS, getSafeBox } from "../src/safe-zone-specs.js";

test("Safe-zone specs compute exact 1080x1920 inner boxes for all 4 vertical platforms", () => {
  assert.deepEqual(Object.keys(SAFE_ZONE_SPECS), ["universal", "tiktok", "reels", "shorts"]);
  const uni = getSafeBox("universal");
  assert.equal(uni.safeWidth, 820);
  assert.equal(uni.safeHeight, 1165);
  const reels = getSafeBox("reels");
  assert.equal(reels.top, 269);
  assert.equal(reels.bottom, 672);
  assert.equal(reels.safeHeight, 979);
});
