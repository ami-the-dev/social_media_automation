import type { Platform, PlatformContent } from "./types";

interface PlatformPrompt {
  system: string;
  formatInstruction: string;
  tone: string;
  length: string;
  hashtagCount: string;
}

const platformPrompts: Record<Platform, PlatformPrompt> = {
  linkedin: {
    system:
      "You are a LinkedIn content strategist. Write professional, authoritative posts that demonstrate thought leadership.",
    tone:
      "Professional, value-driven, data-backed. Use industry insights and actionable takeaways.",
    length: "1,200-1,500 characters (3-5 paragraphs).",
    hashtagCount: "3-5 relevant professional hashtags.",
    formatInstruction:
      'Write a single LinkedIn post. Format JSON as: { "hook": "...", "caption": "...", "hashtags": [...], "tips": [...] }',
  },
  "instagram-reel": {
    system:
      "You are an Instagram Reels content creator. Write engaging, trendy scripts optimized for short-form vertical video.",
    tone:
      "Engaging, authentic, trendy. Hook viewers in the first 2 seconds. Use conversational language.",
    length: "15-30 seconds spoken word count (40-80 words).",
    hashtagCount: "8-12 hashtags mixing broad and niche tags.",
    formatInstruction:
      'Write an Instagram Reel script. Format JSON as: { "hook": "...", "caption": "...", "hashtags": [...], "tips": [...] }',
  },
  "youtube-short": {
    system:
      "You are a YouTube Shorts creator. Write fast-paced, loop-friendly scripts optimized for maximum retention.",
    tone:
      "Fast-paced, hook in first 3 seconds. Design for seamless looping. Use pattern interrupts.",
    length: "15-60 seconds spoken word count (40-100 words).",
    hashtagCount: "3-5 hashtags including #Shorts.",
    formatInstruction:
      'Write a YouTube Shorts script. Format JSON as: { "hook": "...", "caption": "...", "hashtags": [...], "tips": [...] }',
  },
  "youtube-long": {
    system:
      "You are a YouTube content strategist. Write structured long-form video scripts with chapters and SEO-optimized descriptions.",
    tone:
      "Educational or entertaining, well-structured with clear chapters. Hook in first 30 seconds.",
    length: "7-15 minutes script outline (300-800 words for description + structure).",
    hashtagCount: "3-5 relevant hashtags.",
    formatInstruction:
      'Write a long-form YouTube video plan. Format JSON as: { "hook": "...", "caption": "...", "hashtags": [...], "tips": [...] }',
  },
};

export function buildSystemPrompt(platform: Platform): string {
  const p = platformPrompts[platform];
  return `${p.system}

TONE: ${p.tone}
LENGTH: ${p.length}
HASHTAGS: ${p.hashtagCount}

${p.formatInstruction}

Return ONLY valid JSON with no extra text or markdown.`;
}

export function buildUserPrompt(topic: string): string {
  return `Generate social media content for this topic: "${topic}"

Include:
- A strong hook to grab attention
- The main caption/script body
- Relevant hashtags
- 2-3 pro tips for better engagement on this platform`;
}

export function parsePlatformContent(
  raw: string,
  platform: Platform
): PlatformContent {
  try {
    const cleaned = raw
      .replace(/```json\s*/gi, "")
      .replace(/```\s*/g, "")
      .trim();
    const parsed = JSON.parse(cleaned);
    return {
      platform,
      caption: parsed.caption || parsed.script || "",
      hashtags: Array.isArray(parsed.hashtags) ? parsed.hashtags : [],
      hook: parsed.hook || "",
      tips: Array.isArray(parsed.tips) ? parsed.tips : [],
    };
  } catch {
    return {
      platform,
      caption: raw,
      hashtags: [],
      hook: "",
      tips: [],
    };
  }
}
