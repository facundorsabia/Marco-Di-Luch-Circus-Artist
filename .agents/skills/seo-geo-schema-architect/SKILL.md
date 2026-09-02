---
name: seo-geo-schema-architect
description: >-
  Advanced Schema.org JSON-LD generation (Person, PerformingGroup, VideoObject, ImageGallery),
  OpenGraph/Twitter Cards, GEO location tags, international SEO and AI-crawler discoverability.
---

# SEO, GEO & Schema Architect Guidelines

## 1. Structured Data (JSON-LD)
- Inject `<script type="application/ld+json">` with:
  - `@type: "Person"` with full name, alternateNames, occupation, performerIn, awards, knowsLanguage (`["en", "es", "fr", "pt"]`).
  - `@type: "PerformingGroup"` referencing previous and recurring acts.
  - `@type: "VideoObject"` for key performance reels with duration, thumbnail URL, and embed URL.
  - `@type: "ImageGallery"` describing the media showcase.

## 2. OpenGraph & Social Cards
- Open Graph tags (`og:title`, `og:description`, `og:image`, `og:type: "profile"`, `og:locale`, `og:locale:alternate`).
- Twitter Card tags (`twitter:card: "summary_large_image"`).

## 3. GEO Targeting
- Meta tags for worldwide performance availability:
  - `<meta name="geo.region" content="EU, US, Worldwide" />`
  - Canonical URL and full sitemap coverage.
