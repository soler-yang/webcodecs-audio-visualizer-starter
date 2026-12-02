/**
 * Official 1080x1920 (9:16) Social Safe-Zone Coordinates (2026)
 * Used by Audio Visualizer Online (https://audiovisualizeronline.com/guides/tiktok-reels-youtube-shorts-safe-zone-guide).
 */
export const SAFE_ZONE_SPECS = {
  universal: {
    id: "universal",
    name: "Universal All-3 (Organic)",
    width: 1080,
    height: 1920,
    top: 270,
    bottom: 485,
    left: 80,
    right: 180,
    filename: "universal-9x16-safe-zone-1080x1920.png"
  },
  tiktok: {
    id: "tiktok",
    name: "TikTok In-Feed",
    width: 1080,
    height: 1920,
    top: 240,
    bottom: 484,
    left: 60,
    right: 180,
    filename: "tiktok-safe-zone-1080x1920.png"
  },
  reels: {
    id: "reels",
    name: "Instagram Reels (Meta 14/35/6%)",
    width: 1080,
    height: 1920,
    top: 269,
    bottom: 672,
    left: 65,
    right: 160,
    filename: "instagram-reels-safe-zone-1080x1920.png"
  },
  shorts: {
    id: "shorts",
    name: "YouTube Shorts",
    width: 1080,
    height: 1920,
    top: 250,
    bottom: 460,
    left: 70,
    right: 180,
    filename: "youtube-shorts-safe-zone-1080x1920.png"
  }
};

export function getSafeBox(specId = "universal") {
  const s = SAFE_ZONE_SPECS[specId] || SAFE_ZONE_SPECS.universal;
  return {
    ...s,
    safeX: s.left,
    safeY: s.top,
    safeWidth: s.width - s.left - s.right,
    safeHeight: s.height - s.top - s.bottom
  };
}
