---
title: "Treinamos"
slug: "treinamos"
tagline: "Multi-tenant training platform for trainees, coaches, and gyms."
summary: "A full-stack training, nutrition, and physiotherapy platform spanning Web, Android, iOS, Wear OS, and Apple Watch, complete with a custom 3D anatomical exercise pipeline and an MCP server."
url: "https://treinamos.com"
urlLabel: "treinamos.com"
status: "Active product"
year: "2025 - 2026"
role: "Solo founder & engineer"
category: "Product Engineering"
featured: true
order: 1
stack:
  - "Bun + Hono"
  - "Drizzle ORM"
  - "PostgreSQL"
  - "Next.js"
  - "Kotlin Multiplatform"
  - "Compose Multiplatform"
  - "Blender 3D Pipeline"
  - "Cloudflare Tunnel"
tags:
  - "full-stack"
  - "kotlin-multiplatform"
  - "nextjs"
  - "postgres"
  - "3d-pipeline"
  - "mcp"
coverLight: "/images/projects/treinamos/device-lineup.png"
coverDark: "/images/projects/treinamos/device-lineup.png"
coverAlt: "Treinamos running across laptop web workspace, Android phone, Wear OS watch, and iPhone"
secondaryLight: "/images/projects/treinamos/climb_wide_light.webp"
secondaryDark: "/images/projects/treinamos/climb_wide_dark.webp"
secondaryAlt: "Five 3D anatomical exercise renders showing highlighted primary and secondary muscles"
gallery:
  - light: "/images/projects/treinamos/web-client-hub-light.webp"
    dark: "/images/projects/treinamos/web-client-hub-dark.webp"
    alt: "Treinamos professional client hub showing training adherence, pain body map, and goals"
    caption: "Professional client hub with weekly plan progress, pain body map, and billing status."
    aspect: "wide"
  - light: "/images/projects/treinamos/web-gym-dashboard-light.webp"
    dark: "/images/projects/treinamos/web-gym-dashboard-dark.webp"
    alt: "Treinamos organization dashboard showing daily classes, client metrics, and gym announcements"
    caption: "Organization workspace for gyms and clinics managing classes, staff modules, and revenue."
    aspect: "wide"
  - light: "/images/projects/treinamos/climb_wide_light.webp"
    dark: "/images/projects/treinamos/climb_wide_dark.webp"
    alt: "3D anatomical clay figures highlighting targeted muscles across five exercises"
    caption: "Pre-rendered 3D exercise visual pipeline mapping 44 paired muscles across light and dark backgrounds."
    aspect: "wide"
  - light: "/images/projects/treinamos/phone-home-light.webp"
    dark: "/images/projects/treinamos/phone-home-dark.webp"
    alt: "Treinamos mobile home screen showing today's workout, meal targets, and recent sessions"
    caption: "Mobile home screen built with Compose Multiplatform, syncing workouts offline-first."
    aspect: "portrait"
  - light: "/images/projects/treinamos/back_square_light.webp"
    dark: "/images/projects/treinamos/back_square_dark.webp"
    alt: "3D anatomical back muscle view rendered for the Treinamos exercise library"
    caption: "Square 3D muscle study rendered from the same Blender pipeline used for exercise demos."
    aspect: "portrait"
highlights:
  - "Three workspaces in a single account: Personal (trainee), Professional (coach, nutritionist, physiotherapist), and Organization (gym or clinic)."
  - "Shared Kotlin workout core running active sessions across Android, iOS, Wear OS, and watchOS with Bluetooth phone-to-watch sync."
  - "Custom Blender 3D rendering pipeline generating light and dark anatomical muscle maps and looping exercise animations."
  - "Built-in MCP server with OAuth authorization so users can connect their own AI assistant directly to their training data."
---

## Why I built it

Most fitness software splits the world into separate apps: one tool for athletes logging sets, another for coaches writing plans, another for physios tracking pain and clinical notes, and a fourth for gyms running classes and payments.

**Treinamos** (`treinamos.com`) unifies those roles under one account and one data model. A person can train in their Personal workspace, coach clients in a Professional workspace, and run classes or staff schedules inside an Organization workspace without juggling multiple accounts.

## Architecture at a glance

The project runs as a single monorepo covering backend, web, mobile, watch apps, and 3D media pipelines:

- **Backend**: Bun and Hono API with Drizzle ORM on self-hosted Supabase Postgres, structured logging, Prometheus metrics, and layered authorization gates (workspace context, role, module, and subscription quota checks).
- **Web app**: Next.js App Router with URL-scoped workspaces (`/w/personal`, `/w/professional`, `/w/org/[orgId]`), a drag-and-drop calendar handling both clock-timed appointments and day-ordered training plans, and clinical records for physiotherapists.
- **Mobile and Watch**: Kotlin Multiplatform and Compose Multiplatform with a pure Kotlin `:workoutCore` engine shared across Android, iOS, Wear OS, and watchOS. Active sessions merge field-by-field across devices and sync over Bluetooth between phone and watch even without internet.
- **Infrastructure**: Deployed on an OVHcloud VPS via Coolify behind Cloudflare Tunnel, with automated backup and migration rehearsal hooks on merge to `main`.

## 3D anatomical pipeline and body map

Instead of embedding third-party YouTube links or mismatched stock GIFs, I built a deterministic 3D pipeline over a canonical 44-muscle (88 left/right zone) taxonomy.

Each exercise renders a neutral clay figure with primary, secondary, and stabilizer muscles shaded directly onto the mesh in both light and dark themes. The same muscle taxonomy powers the interactive pain report map, so when a trainee logs left-knee soreness after a run, their coach and physiotherapist see it immediately on the client hub.

## Bringing your own AI via MCP

Rather than bolting a generic chatbot into the sidebar, Treinamos exposes an authenticated **Model Context Protocol (MCP)** server. Trainees and coaches authorize their preferred AI assistant through OAuth with granular read or read/write permissions, obeying the exact same workspace and privacy gates as the web and mobile apps.
