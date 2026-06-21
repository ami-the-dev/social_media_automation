import sharp from "sharp";
import { getBrandKit } from "./brand-kit";

export interface GenerateImageParams {
  hook: string;
  platform: string;
  caption?: string;
}

function truncate(text: string, max: number): string {
  return text.length > max ? text.slice(0, max - 1) + "…" : text;
}

function wrapText(text: string, charsPerLine: number): string {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if ((current + " " + word).length > charsPerLine) {
      lines.push(current);
      current = word;
    } else {
      current = current ? current + " " + word : word;
    }
  }
  if (current) lines.push(current);
  return lines.join("\n");
}

const PLATFORM_LABELS: Record<string, string> = {
  linkedin: "LINKEDIN",
  "instagram-reel": "INSTAGRAM REEL",
  "youtube-short": "YOUTUBE SHORTS",
  "youtube-long": "YOUTUBE VIDEO",
};

const DEFAULT_COLORS = {
  primary: "#8B5CF6",
  accent: "#F43F5E",
  background: "#050505",
  "text-primary": "#FFFFFF",
  "text-secondary": "#A1A1AA",
  border: "#27272A",
};

function buildSvg(
  width: number,
  height: number,
  hook: string,
  platform: string,
  caption?: string
): string {
  const kit = getBrandKit();
  const c = {
    primary: kit.primaryColor || DEFAULT_COLORS.primary,
    accent: kit.accentColor || DEFAULT_COLORS.accent,
    background: DEFAULT_COLORS.background,
    "text-primary": DEFAULT_COLORS["text-primary"],
    "text-secondary": DEFAULT_COLORS["text-secondary"],
    border: DEFAULT_COLORS.border,
  };
  const brandName = kit.brandName || "Aether Nexus";

  const label = PLATFORM_LABELS[platform] || platform.toUpperCase();
  const title = truncate(hook, width < 800 ? 80 : 120);
  const subtitle = caption ? truncate(caption.replace(/\n/g, " "), width < 800 ? 120 : 200) : "";
  const isVertical = height > width;

  const titleFontSize = isVertical ? 36 : 48;
  const subtitleFontSize = isVertical ? 14 : 18;
  const labelFontSize = isVertical ? 10 : 12;
  const maxChars = isVertical ? 25 : 40;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="accentBar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${c.primary}"/>
      <stop offset="100%" stop-color="${c.accent}"/>
    </linearGradient>
    <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${c.primary}" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="${c.accent}" stop-opacity="0.05"/>
    </linearGradient>
  </defs>

  <rect width="${width}" height="${height}" rx="24" fill="${c.background}"/>

  <rect x="0" y="0" width="${width}" height="4" fill="url(#accentBar)"/>

  <circle cx="${width - 80}" cy="60" r="120" fill="url(#glow)"/>
  <circle cx="80" cy="${height - 80}" r="90" fill="url(#glow)"/>

  <text x="40" y="52" font-family="'Space Mono','Courier New',monospace" font-size="${labelFontSize}" font-weight="600" fill="${c.primary}" letter-spacing="3">
    ${label}
  </text>

  <line x1="40" y1="${isVertical ? 100 : 90}" x2="${isVertical ? 160 : 140}" y2="${isVertical ? 100 : 90}" stroke="${c.border}" stroke-width="1"/>

  <text x="40" y="${isVertical ? 140 : 130}" font-family="Inter,'Helvetica Neue',sans-serif" font-size="${titleFontSize}" font-weight="500" fill="${c["text-primary"]}" letter-spacing="-0.5">
    ${wrapText(title, maxChars).split("\n").map((line, i) =>
      `<tspan x="40" dy="${i === 0 ? 0 : titleFontSize + 8}">${line}</tspan>`
    ).join("")}
  </text>

  ${subtitle ? `
  <text x="40" y="${isVertical ? titleFontSize + 180 : titleFontSize + 160}" font-family="'Space Mono','Courier New',monospace" font-size="${subtitleFontSize}" fill="${c["text-secondary"]}">
    ${wrapText(subtitle, maxChars + 10).split("\n").slice(0, 3).map((line, i) =>
      `<tspan x="40" dy="${i === 0 ? 0 : subtitleFontSize + 6}">${line}</tspan>`
    ).join("")}
  </text>
  ` : ""}

  <rect x="40" y="${height - 70}" width="20" height="20" rx="4" fill="${c.primary}" opacity="0.8"/>
  <rect x="68" y="${height - 70}" width="16" height="20" rx="4" fill="${c.accent}" opacity="0.6"/>

  <text x="94" y="${height - 54}" font-family="Inter,'Helvetica Neue',sans-serif" font-size="13" font-weight="500" fill="${c["text-secondary"]}">
    ${brandName}
  </text>
</svg>`;
}

const DIMENSIONS: Record<string, { width: number; height: number }> = {
  linkedin: { width: 1200, height: 627 },
  "instagram-reel": { width: 1080, height: 1920 },
  "youtube-short": { width: 1080, height: 1920 },
  "youtube-long": { width: 1280, height: 720 },
};

export async function generateImage(
  params: GenerateImageParams
): Promise<Buffer> {
  const dims = DIMENSIONS[params.platform] || DIMENSIONS.linkedin;
  const svg = buildSvg(dims.width, dims.height, params.hook, params.platform, params.caption);
  return sharp(Buffer.from(svg)).png().toBuffer();
}

export function getImageDimensions(platform: string): { width: number; height: number } {
  return DIMENSIONS[platform] || DIMENSIONS.linkedin;
}
