# Product Requirements Document: Social Media Content Generator

| Metadata | |
|---|---|
| **Product Name** | Social Media Content Generator |
| **Version** | 1.0 |
| **Status** | Draft |
| **Author** | Product Team |
| **Date** | 2026-06-21 |

---

## 1. Executive Summary

Automate the creation of platform-optimized social media posts (images + captions) for LinkedIn, Instagram Reels, YouTube Shorts, and long-form YouTube videos. The system ingests a topic/brief and outputs ready-to-publish assets for each platform, respecting platform-specific dimensions, duration limits, tone, and content best practices.

---

## 2. Goals & Objectives

| Goal | Success Metric |
|---|---|
| Reduce content creation time | < 5 min per multi-platform batch |
| Maintain brand consistency | 100% of outputs pass brand-guardrails |
| Maximize engagement per platform | Captions use platform-native formatting |
| Scale to N platforms with zero rework | Add a new platform config in < 1 dev day |

---

## 3. Target Audience

- **Primary:** Social media managers, content creators, marketing teams
- **Secondary:** Small business owners, freelancers managing their own social presence

---

## 4. Supported Platforms & Outputs

| Platform | Content Type | Aspect Ratio | Max Duration | Notes |
|---|---|---|---|---|
| **LinkedIn** | Single image / Carousel + text post | 1.91:1 (1200×627) / 1:1 (1080×1080) | N/A | Carousel support, link in comments |
| **Instagram Reels** | Short vertical video | 9:16 (1080×1920) | 90 s | Trending audio overlay, text overlays |
| **YouTube Shorts** | Short vertical video | 9:16 (1080×1920) | 60 s | #Shorts hashtag, loop-friendly |
| **YouTube Long Video** | Landscape video | 16:9 (1920×1080) | Unlimited | Chapters, end screen, description |

---

## 5. Design System (from Social_media.md)

All generated visual assets MUST follow the design tokens defined in `Social_media.md` (Aether Nexus Core Matrix) as the default brand theme. Users can override these via a custom brand kit upload.

### 5.1 Color Palette

| Token | Value | Usage |
|---|---|---|
| Primary | `#8B5CF6` | Buttons, links, accents, interactive elements |
| Secondary | `#000000` | Dark UI elements, backgrounds |
| Accent | `#F43F5E` | CTAs, highlights, badges |
| Background | `#050505` | Card/post background / canvas |
| Surface | `#E2E8F0` | Card surfaces, input backgrounds |
| Text Primary | `#FFFFFF` | Headings, primary copy |
| Text Secondary | `#A1A1AA` | Subtitles, meta, captions |
| Border | `#27272A` | Card borders, dividers |

### 5.2 Typography

| Token | Font | Size | Weight | Usage |
|---|---|---|---|---|
| Display LG | Inter | 64px | 500 | Headlines, hero text in images/videos |
| Body MD | Space Mono | 16px | 400 | Post body copy, captions |
| Label MD | Space Mono | 12px | 600 | Labels, metadata, hashtags |

### 5.3 Spacing & Geometry

| Token | Value | Usage |
|---|---|---|
| Base spacing | 8px | Grid unit |
| Gap | 16px | Between elements |
| Card padding | 24px | Inner padding of cards, post containers |
| Section padding | 80px | Top/bottom padding of sections |

### 5.4 Border Radii

| Token | Value | Usage |
|---|---|---|
| Card radius | 24px | Cards, post containers, image frames |
| Control radius | 24px | Buttons, inputs |
| Pill radius | 9999px | Tags, badges, profile avatars |

### 5.5 Component Patterns

| Component | Style |
|---|---|
| **Card** | Surface background (`#E2E8F0`), card radius (`24px`), subtle border (`#27272A`) |
| **Button** | Primary (`#8B5CF6`) or Accent (`#F43F5E`) background, control or pill radius based on context |
| **Text on dark** | White (`#FFFFFF`) for headings, `#A1A1AA` for secondary text on `#050505` backgrounds |

### 5.6 Motion
- Masked reveals, staggered entrance, hover lift, scroll-triggered transitions
- Keep easing smooth and restrained
- Any ambient / particle effects should be secondary to content

---

## 6. User Stories

### 6.1 Content Generation
- **As a** social media manager, **I want to** input a blog URL or topic, **so that** the system generates platform-optimized posts.
- **As a** content creator, **I want to** choose the platforms I'm posting to, **so that** I don't generate unused assets.
- **As a** marketer, **I want to** preview and edit generated content before publishing, **so that** I maintain quality control.

### 6.2 Image/Visual Generation
- **As a** non-designer, **I want to** automatically generate branded images with text overlays, **so that** I don't need design software.
- **As a** brand manager, **I want to** upload brand guidelines (colors, fonts, logos), **so that** all outputs adhere to brand identity.

### 6.3 Video Generation
- **As a** video editor, **I want to** auto-generate Reels/Shorts with captions, transitions, and background music, **so that** I reduce editing time.

### 6.4 Scheduling & Publishing
- **As a** social media manager, **I want to** schedule posts for optimal times, **so that** engagement is maximized.

---

## 7. Functional Requirements

### FR-1: Topic Ingestion
| ID | Requirement | Priority |
|---|---|---|
| FR-1.1 | Accept a text topic, URL, or uploaded document as input | P0 |
| FR-1.2 | Use AI to extract key points, headline, and hook | P0 |
| FR-1.3 | Support batch input (CSV of topics) | P2 |

### FR-2: Multi-Platform Generation
| ID | Requirement | Priority |
|---|---|---|
| FR-2.1 | Generate platform-specific copy from a single source | P0 |
| FR-2.2 | Apply platform tone rules (professional for LinkedIn, casual for Reels) | P0 |
| FR-2.3 | Respect platform character limits and formatting | P0 |
| FR-2.4 | Generate hashtag sets per platform | P1 |
| FR-2.5 | Apply brand design system (colors, typography, spacing, radii) from `Social_media.md` to all visual outputs | P0 |

### FR-3: Visual Asset Generation
| ID | Requirement | Priority |
|---|---|---|
| FR-3.1 | Generate images via AI based on content context | P0 |
| FR-3.2 | Support brand kit upload (logo, palette, fonts) | P1 |
| FR-3.3 | Generate carousel slides for LinkedIn | P1 |
| FR-3.4 | Generate video with text-to-speech + captions for Reels/Shorts | P1 |
| FR-3.5 | Assemble long-form video with chapters and intro/outro | P2 |
| FR-3.6 | Use `Social_media.md` design tokens (colors, typography, spacing, radii) as default brand styling for all assets when no custom brand kit is uploaded | P0 |

### FR-4: Preview & Edit
| ID | Requirement | Priority |
|---|---|---|
| FR-4.1 | Web-based preview of all generated assets | P0 |
| FR-4.2 | Inline editing of captions | P0 |
| FR-4.3 | Regenerate specific assets without re-running the full pipeline | P1 |

### FR-5: Export & Publish
| ID | Requirement | Priority |
|---|---|---|
| FR-5.1 | Bulk download all assets as ZIP | P0 |
| FR-5.2 | One-click copy of caption text per platform | P0 |
| FR-5.3 | Direct publish to platform APIs (optional OAuth) | P2 |
| FR-5.4 | Schedule post with platform-native scheduler integration | P2 |

---

## 8. Non-Functional Requirements

| ID | Requirement | Target |
|---|---|---|
| NFR-1 | Generation time per batch | < 120 s |
| NFR-2 | Image resolution minimum | 1080×1080 px |
| NFR-3 | Supported languages | English (v1), i18n-ready |
| NFR-4 | Uptime | 99.9% |
| NFR-5 | User data privacy | SOC 2 / GDPR compliant |
| NFR-6 | Accessibility | Alt-text on all generated images |
| NFR-7 | Royalty-free compliance | 100% of third-party assets must be CC0 / public domain / properly licensed |

---

## 9. System Architecture (High-Level)

```
User Input (topic/URL) 
    │
    ▼
┌─────────────────────────────┐
│  Orchestrator Service        │
│  - Parse topic               │
│  - Enrich with AI (GPT/LLM) │
└──────┬──────────────────────┘
       │
       ├──→ Caption Generator → Platform-specific text
       ├──→ Image Generator    → AI image / template renderer
       ├──→ Video Assembler    → FFmpeg / programmatic video
       └──→ Asset Bundler      → ZIP + preview API
```

### Key Components
- **LLM Service**: GPT-4 / Claude for copy, hashtags, hooks
- **Image Service**: AI generation (DALL-E / Stable Diffusion) or template engine using royalty-free stock assets from [Unsplash](https://unsplash.com), [Pexels](https://pexels.com), [Pixabay](https://pixabay.com)
- **Video Service**: Remotion / FFmpeg for programmatic video assembly; use royalty-free footage from [Pexels Videos](https://pexels.com/videos), [Coverr](https://coverr.co), [Mixkit](https://mixkit.co)
- **Audio Service**: Royalty-free music & SFX from [Uppbeat](https://uppbeat.io), [Pixabay Music](https://pixabay.com/music), [Mixkit Music](https://mixkit.co/free-stock-music), [Freesound](https://freesound.org) (CC0)
- **Fonts**: Google Fonts (open-source licensed)
- **Storage**: S3 / Azure Blob for generated assets
- **API Layer**: FastAPI / Next.js API routes

---

## 10. Data Model (Simplified)

```
ContentBrief {
  id: UUID
  topic: string
  sourceUrl?: string
  platformTargets: Platform[]
  brandKitId?: UUID
  status: 'draft' | 'generated' | 'edited' | 'published'
}

GeneratedPost {
  id: UUID
  briefId: UUID
  platform: Platform
  caption: string
  hashtags: string[]
  assets: Asset[]
  status: Status
}

Asset {
  id: UUID
  type: 'image' | 'video' | 'carousel_slide'
  url: string
  dimensions: { w, h }
  altText: string
}
```

---

## 11. Out of Scope (v1)

- Live video / streaming content
- TikTok (pending platform analysis)
- Automated A/B testing of posts
- Analytics / engagement tracking
- Community management / replies

---

## 12. Future Considerations (v2+)

- AI-powered content calendar with auto-suggestions
- Competitor content analysis
- Multi-language auto-translation
- Performance analytics dashboard
- Team collaboration with approval workflows

---

## 13. Royalty-Free Resources

All third-party assets used in the system MUST be sourced from royalty-free / open-license providers to ensure users can legally publish generated content without additional licensing fees.

### 13.1 Images

| Provider | License Type | Notes |
|---|---|---|
| [Unsplash](https://unsplash.com) | Free (Unsplash License) | High-quality editorial & stock photos |
| [Pexels](https://pexels.com) | Free (Pexels License) | Photos & illustrations |
| [Pixabay](https://pixabay.com) | Free (Pixabay License / CC0) | Largest CC0 collection |
| [Openverse](https://openverse.org) | CC0 / CC-BY | Search engine for CC-licensed media |

### 13.2 Videos & Footage

| Provider | License Type | Notes |
|---|---|---|
| [Pexels Videos](https://pexels.com/videos) | Free (Pexels License) | Stock video clips |
| [Coverr](https://coverr.co) | Free (Coverr License) | Cinematic footage |
| [Mixkit](https://mixkit.co) | Free (Mixkit License) | Video templates & clips |
| [Pixabay Videos](https://pixabay.com/videos) | CC0 | No attribution required |

### 13.3 Music & Audio

| Provider | License Type | Notes |
|---|---|---|
| [Uppbeat](https://uppbeat.io) | Free (Uppbeat License) | Royalty-free music, attribution optional |
| [Pixabay Music](https://pixabay.com/music) | CC0 | No attribution required |
| [Mixkit Music](https://mixkit.co/free-stock-music) | Free (Mixkit License) | Royalty-free tracks & SFX |
| [Freesound](https://freesound.org) | CC0 / CC-BY | Sound effects; filter by CC0 |
| [YouTube Audio Library](https://www.youtube.com/audiolibrary) | Free (YouTube ToS) | Music & SFX for YouTube content |

### 13.4 Fonts

| Provider | License Type | Notes |
|---|---|---|
| [Google Fonts](https://fonts.google.com) | Open Source (OFL / Apache) | 1,500+ font families |
| [Font Squirrel](https://fontsquirrel.com) | 100% Free / OFL | Curated commercial-use fonts |

### 13.5 Enforcement

| ID | Requirement | Priority |
|---|---|---|
| RR-1 | All third-party API calls MUST restrict results to royalty-free / CC0 filters | P0 |
| RR-2 | Asset metadata MUST store license type and attribution text if required | P0 |
| RR-3 | Generated output MUST be free of watermarks from source providers | P0 |
| RR-4 | System MUST log license provenance for audit / compliance | P1 |
| RR-5 | Attribution MUST be auto-appended to captions when license requires it | P1 |

---

## 14. Appendix: Platform Format Reference

### LinkedIn
- **Image Sizes**: 1200×627 (link), 1080×1080 (square)
- **Carousel**: PDF format, 2-10 slides
- **Caption**: 3,000 char limit, best with 1,200-1,500
- **Hashtags**: 3-5 max, keep professional
- **Tone**: Professional, value-driven, data-backed

### Instagram Reels
- **Resolution**: 1080×1920 (9:16)
- **Duration**: 15-90 seconds
- **Text Overlays**: Top & bottom safe zones (185px padding)
- **Audio**: Trending audio recommended; fallback to royalty-free tracks (Uppbeat, Pixabay Music)
- **Hashtags**: 5-15, mix of broad + niche
- **Tone**: Engaging, trending, authentic

### YouTube Shorts
- **Resolution**: 1080×1920 (9:16)
- **Duration**: 15-60 seconds
- **Loop**: Design for seamless loop
- **Hashtags**: #Shorts required, 3-5 additional
- **Tone**: Hook in first 3s, fast-paced

### YouTube Long Video
- **Resolution**: 1920×1080 (16:9)
- **Duration**: 7-15 minutes (recommended)
- **Chapters**: 3-5 timestamps in description
- **Thumbnail**: 1280×720 custom thumbnail
- **Description**: 5,000 char limit, SEO-optimized
- **Tone**: Educational / entertaining, structured

---

## 15. Glossary

| Term | Definition |
|---|---|
| Asset | Any generated file (image, video, PDF) |
| Brand Kit | Collection of brand colors, fonts, logos, and voice guidelines |
| Carousel | Multi-slide LinkedIn post (PDF format) |
| Hook | Opening statement designed to capture attention |
| Platform | Target social media outlet (LinkedIn, Instagram, etc.) |
| Reel | Short-form vertical video on Instagram |
| Short | Short-form vertical video on YouTube |
