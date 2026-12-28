<div align="center">

<!-- Banner / Logo -->
<a href="https://neydrix-website.vercel.app/">
  <img src="YOUR_LOGO_URL" alt="Neydrix Studio Logo" width="180" />
</a>

# **N E Y D R I X**

*Digital craft, interactive 3D showcases, and founder-led studio engineering.*

<br />

<!-- Badges -->
<p align="center">
  <a href="https://neydrix-website.vercel.app/">
    <img src="https://img.shields.io/badge/LIVE_SITE-neydrix--website.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Site" />
  </a>
  <a href="https://github.com/Neydrix/neydrix-website">
    <img src="https://img.shields.io/badge/GITHUB-Neydrix%2Fneydrix--website-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repo" />
  </a>
  <img src="https://img.shields.io/badge/STATUS-PRE--LAUNCH_%2F_ACTIVE-2563EB?style=for-the-badge" alt="Status" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-91.6%25-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Next.js-App_Router-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/Three.js-Interactive_3D-000000?style=flat-square&logo=threedotjs&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/Docker-Ready-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker" />
</p>

<br />

[Explore Live Demo](https://neydrix-website.vercel.app/) · [View Architecture](#architecture--highlights) · [Run Locally](#local-development)

</div>

---

## ✦ Overview

**Neydrix** is the official web presence for **Neydrix Studio**—built to present core services, selected work, founder profiles with portfolio links, structured project brief intake, and legal documentation with smooth mobile and desktop interactions.

- **🚀 Live Deployment:** [neydrix-website.vercel.app](https://neydrix-website.vercel.app/)
- **🎨 Visual System:** Dark default theme with persistent light-mode support (`app/theme.css`) and pointer-reactive motion backgrounds (`components/extras/`).
- **🧊 Interactive Showcase:** High-DPI 3D product presentation with automatic lighter rendering on constrained touch devices and a static fallback when WebGL cannot initialize.

---

## ✦ Architecture & Highlights

| Area | What It Covers | Key Locations |
| :--- | :--- | :--- |
| **Navigation & Chrome** | Responsive top bar, hamburger/full-screen menu, theme toggle, audio controls | `components/SiteChrome.tsx`<br>`components/extras/ThemeToggle.tsx` |
| **3D Scene & Quality** | Interactive 3D laptop/object rendering and adaptive quality scaling | `three/`<br>`lib/useQuality.ts`, `lib/store.ts` |
| **Work & Founders** | Case study previews and founder profiles (including external portfolio URLs) | `components/Work.tsx`<br>`lib/founders.ts` |
| **Security & Routing** | Per-request CSP headers, `robots.txt`, sitemap, and `security.txt` | `proxy.ts`<br>`public/.well-known/security.txt` |

---

## ✦ Project Structure

```text
neydrix-website/
├── app/            # Next.js routes, layouts, and theme.css
├── components/     # UI sections, SiteChrome, Work, and extras/
├── lib/            # Store, founders data, and adaptive quality hooks
├── public/         # Static assets & .well-known/security.txt
├── three/          # Interactive 3D scene setup & rendering
├── proxy.ts        # Security & per-request CSP headers
├── Dockerfile      # Container build configuration
└── compose.yaml    # Local Docker Compose setup
