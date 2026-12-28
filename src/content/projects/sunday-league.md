---
title: "Sunday League"
slug: "sunday-league"
tagline: "Casual team-sports organiser with live scoring, lineups, and post-match votes."
summary: "A mobile-first platform for futsal, football, padel, basketball, and tennis groups to schedule games, score live across every phone, vote on match awards, and track season stats."
url: "https://sundayleague.pfcouto.eu.org"
urlLabel: "sundayleague.pfcouto.eu.org"
status: "Shipped"
year: "2025 - 2026"
role: "Creator & developer"
category: "Mobile & Realtime"
featured: true
order: 2
stack:
  - "Kotlin Multiplatform"
  - "Compose Multiplatform"
  - "Bun + Hono"
  - "Supabase Realtime"
  - "Room KMP"
  - "MapLibre + OSM"
  - "Astro"
tags:
  - "kotlin-multiplatform"
  - "realtime"
  - "mobile"
  - "bun"
  - "astro"
  - "supabase"
coverLight: "/images/projects/sunday-league/p1-home.png"
coverDark: "/images/projects/sunday-league/p1-home.png"
coverAlt: "Sunday League mobile home screen showing live futsal score, next match countdown, and recent padel results"
secondaryLight: "/images/projects/sunday-league/p2-live.png"
secondaryDark: "/images/projects/sunday-league/p2-live.png"
secondaryAlt: "Sunday League live split-screen scoreboard with match timer for Orange Bibs versus Blue Bibs"
gallery:
  - light: "/images/projects/sunday-league/p1-home.png"
    dark: "/images/projects/sunday-league/p1-home.png"
    alt: "Sunday League home dashboard showing live futsal match and open award vote"
    caption: "Matchday home feed surfacing live matches, open award votes, and upcoming kick-offs."
    aspect: "portrait"
  - light: "/images/projects/sunday-league/p2-live.png"
    dark: "/images/projects/sunday-league/p2-live.png"
    alt: "Full-screen live scoreboard synced in real time across devices"
    caption: "Live scoreboard supporting cumulative and set-based sports with Supabase Realtime Broadcast."
    aspect: "portrait"
  - light: "/images/projects/sunday-league/p3-details.png"
    dark: "/images/projects/sunday-league/p3-details.png"
    alt: "Completed match detail screen with venue directions, pitch cost splitting, and MVP award"
    caption: "Post-match summary with venue directions, pitch cost split, and player-voted awards."
    aspect: "portrait"
  - light: "/images/projects/sunday-league/p6-stats.png"
    dark: "/images/projects/sunday-league/p6-stats.png"
    alt: "Player career statistics broken down by sport and group"
    caption: "Per-sport career statistics, recognition counts, and group win-draw-loss records."
    aspect: "portrait"
highlights:
  - "Supports 8 sport formats including cumulative scoring (futsal, football, basketball, handball) and set-based play (padel, tennis, volleyball, badminton)."
  - "Realtime live scoreboard powered by Supabase Broadcast with a pause-aware match clock and instant undo."
  - "24-hour post-match Award Votes for MVP, Noble Mention, and Best Defender, plus shareable match cards."
  - "Pending user profiles so organisers can log regular players before they ever install the app, linking history automatically on signup."
---

## Why I built it

Organising a weekly futsal or padel game usually turns into a messy WhatsApp thread: confirming who is in, splitting teams fairly, remembering the final score, splitting pitch rent, and arguing over who played best.

**Sunday League** (`sundayleague.pfcouto.eu.org`) keeps casual groups organised without turning a friendly match into league bureaucracy.

## Key engineering pieces

- **Shared Kotlin Multiplatform app**: Android and iOS share business logic, Ktor networking, Room KMP offline read cache, ViewModels, and Compose Multiplatform screens, keeping platform hosts thin.
- **Realtime scoring without friction**: Any player in the session can track points, goals, assists, or sets on a high-contrast full-screen scoreboard. Updates fan out over Supabase Realtime Broadcast so every phone on the sideline stays in sync.
- **Zero-friction onboarding via pending profiles**: In casual groups, not everyone installs the app on day one. Organisers can add pending player profiles so lineups and stats remain accurate immediately; when that player signs up later with a matching email, their entire match history links automatically.
- **Maps, weather, and notifications**: Upcoming games check OpenWeatherMap forecasts for suitability warnings, pick venues via MapLibre and OpenStreetMap (or Apple MapKit on iOS), and send push notifications through Firebase Cloud Messaging.

## Marketing site in Astro

Alongside the mobile app and Bun/Hono backend, the public site at `sundayleague.pfcouto.eu.org` is built as a lightweight static Astro site, keeping landing page loads fast and maintenance minimal.
