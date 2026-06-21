import fs from "fs";
import path from "path";
import type { BrandKit } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const FILE_PATH = path.join(DATA_DIR, "brand-kit.json");

const DEFAULT_BRAND_KIT: BrandKit = {
  primaryColor: "#8B5CF6",
  accentColor: "#F43F5E",
  fontDisplay: "Inter",
  fontBody: "Space Mono",
  logoPath: null,
  brandName: "Aether Nexus",
  updatedAt: new Date().toISOString(),
};

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function getBrandKit(): BrandKit {
  ensureDataDir();
  try {
    if (fs.existsSync(FILE_PATH)) {
      const raw = fs.readFileSync(FILE_PATH, "utf-8");
      return { ...DEFAULT_BRAND_KIT, ...JSON.parse(raw) };
    }
  } catch {
    // Fall through to default
  }
  return DEFAULT_BRAND_KIT;
}

export function saveBrandKit(kit: Partial<BrandKit>): BrandKit {
  ensureDataDir();
  const current = getBrandKit();
  const updated: BrandKit = {
    ...current,
    ...kit,
    updatedAt: new Date().toISOString(),
  };
  fs.writeFileSync(FILE_PATH, JSON.stringify(updated, null, 2), "utf-8");
  return updated;
}
