<div align="center">

# NEYDRIX

**Digital craft, interactive 3D showcases, and founder-led studio engineering.**

[![Live Site](https://img.shields.io/badge/Live%20Site-neydrix--website.vercel.app-0A0A0A?style=for-the-badge&logo=vercel&logoColor=white)](https://neydrix-website.vercel.app/)
[![Repository](https://img.shields.io/badge/GitHub-Neydrix%2Fneydrix--website-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Neydrix/neydrix-website)
[![Status](https://img.shields.io/badge/Status-Pre--Launch%20%2F%20Active-2563EB?style=for-the-badge)](#launch-checklist)

<br />

<a href="https://neydrix-website.vercel.app/">
  <img src="public/logo.png" alt="Neydrix Studio" width="420" />
</a>

</div>

---

## Overview

**Neydrix** is the official web presence for Neydrix Studio—built to present core services, selected work, founder profiles with portfolio links, project brief intake, and legal documentation with smooth mobile and desktop interactions.

- **Live Deployment:** [https://neydrix-website.vercel.app/](https://neydrix-website.vercel.app/)
- **Visual System:** Dark default theme with persistent light-mode support (`app/theme.css`) and pointer-reactive motion backgrounds (`components/extras/`).
- **Interactive Showcase:** High-DPI 3D product presentation with automatic lighter rendering on constrained touch devices and a static fallback when WebGL cannot initialize.

---

## Highlights & Architecture

| Area | What It Covers | Key Locations |
| :--- | :--- | :--- |
| **Navigation & Chrome** | Responsive top bar, hamburger/full-screen menu, theme toggle, audio controls | `components/SiteChrome.tsx`, `components/extras/ThemeToggle.tsx` |
| **3D Scene & Quality** | Interactive 3D laptop/object rendering and adaptive quality scaling | `three/`, `lib/useQuality.ts`, `lib/store.ts` |
| **Work & Founders** | Case study previews and founder profiles (including portfolio URLs) | `components/Work.tsx`, `lib/founders.ts` |
| **Security & Routing** | Per-request CSP headers, `robots.txt`, sitemap, and `security.txt` | `proxy.ts`, `public/.well-known/security.txt` |

---

## Local Development

### Run with Docker

Use Docker Desktop on macOS or Windows, or Docker Engine with the Compose plugin on Linux (Linux containers):

```bash
docker compose up --build
