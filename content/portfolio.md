---
title: "Portfolio"
date: 2026-03-09
author: "Jan-Erik"
description: "Jan-Erik BÃ¤hr is a software developer focused on React, TypeScript, Node.js, C#, Unity, architecture, and testing."
aliases:
  - /about-me/
---

{{< portfolio-hero >}}

---

## Featured Projects

### Meowdieval Tactics (Unity / C#)

Meowdieval Tactics is a tactical autobattler in progress. I work on game design and programming, currently focused on Adventure Mode, the content pipelines for dialogues, quests and maps, and the web-based editor used to author them.

{{< portfolio-facts label="Meowdieval Tactics project facts" >}}
**Role:** Game design and programming on a team project

**Stack:** Unity, C#, Steamworks, Google Play Games Services, Neon Functions (Node.js / TypeScript), PostgreSQL

**Focus:** Adventure Mode, content pipelines for dialogues, quests and maps, web-based authoring editor, Ranked backend

**Status:** Work in progress
{{< /portfolio-facts >}}

{{< screenshot-gallery title="Meowdieval Tactics Screenshot Gallery" src1="/img/meowdieval/battle-large.webp" caption1="Automatic battles with a bit of physics chaos" src2="/img/meowdieval/adventure-floor-1.webp" caption2="Adventure Mode map" src3="/img/meowdieval/quest-offer.webp" caption3="Quest dialogue" >}}

[Read the Meowdieval Tactics article](/post/meowdieval-tactics-project-introduction/)

### matchpicks.de (React / TypeScript)

A full-stack learning project for picking games in minor and amateur sports leagues. I built it end to end, from the initial data model and application architecture to the React client, backend services, sports-data ingestion, and deployment.

Matchpicks is currently used by a small group of friends. It works end to end, and the public demo uses an isolated sandbox so visitors can explore the product without creating an account. I am considering a broader rollout to minor and amateur leagues later; for now, the project is primarily a place to learn, ship, and document technical decisions.

{{< portfolio-facts label="Matchpicks project facts" >}}
**Role:** Solo developer

**Stack:** React, TypeScript, Node.js, PostgreSQL

**Focus:** Multi-league workflows, data ingestion, standings, admin tooling

**Source:** Private repository; public demo and technical write-ups
{{< /portfolio-facts >}}

[Visit matchpicks.de](https://matchpicks.de)

{{< matchpicks-demo >}}

{{< screenshot-gallery title="Matchpicks Screenshot Gallery" src1="/img/matchpicks-dashboard-overview.webp" caption1="Dashboard overview: the main landing page for players, with active leagues and the number of picks still missing." src2="/img/matchpicks-picks-page.webp" caption2="Picks page: the main league workspace where players move between picks, standings, my picks, and settings." src3="/img/matchpicks-league-command-center.webp" caption3="League command center: an admin-oriented overview for checking progress and moving each league forward week by week." src4="/img/matchpicks-integrity-dashboard.webp" caption4="Integrity dashboard: a conflict review screen for comparing data sources and resolving mismatches." src5="/img/matchpicks-sports-data-management.webp" caption5="Sports data management: the back-office area for leagues, seasons, schedules, results, scrapers, and activity logs." >}}

{{< article-series series="matchpicks" >}}
{{< /article-series >}}

### Video Store Manager (Unity / C#)
Personal Unity project: a small management simulation about running a VHS rental shop. It is a playground for architecture and automated testing rather than a shipped product.

{{< portfolio-facts label="Video Store Manager project facts" >}}
**Role:** Solo developer

**Focus:** Testable simulation logic and Unity presentation

**Status:** Active local project; demo video in progress
{{< /portfolio-facts >}}

{{< screenshot-gallery title="Video Store Manager Screenshot Gallery" src1="/img/video-store-manager-01-living-store-simulation.webp" caption1="Living store simulation: Customers, employees, time, and store systems running together." src2="/img/video-store-manager-02-employees-specialize.webp" caption2="Employees specialize: Staff split work between customer-facing service and stock handling." src3="/img/video-store-manager-04-stock-handling-from-storage.webp" caption3="Stock handling from storage: An employee retrieves titles from storage as part of the store workflow." src4="/img/video-store-manager-06-inventory-and-market-catalog.webp" caption4="Inventory and market: The catalogue UI supports browsing, purchasing, and managing movie titles." src5="/img/video-store-manager-06-store-operations-30-days.webp" caption5="Store operations over 30 days: Traffic, rentals, rented-out titles, and overdue returns across the run." src6="/img/video-store-manager-07-customer-analytics-30-days.webp" caption6="Customer analytics: Happiness, wait time, loyalty, and returning customers over time." src7="/img/video-store-manager-08-employee-workload-30-days.webp" caption7="Employee workload: Idle time versus working time across the simulation." src8="/img/video-store-manager-09-research-timeline-30-days.webp" caption8="Research timeline: Discovered traits and research events by day." >}}

{{< article-series series="video-store-manager" >}}
{{< /article-series >}}

{{< tech-insight >}}
**Technical overview**
The codebase separates simulation logic from presentation so economy, staffing, inventory, and customer behaviour can evolve without growing a tangle of scene references. Game rules live in plain C# with narrow service boundaries; Unity handles rendering, input, and the pixel-art front end. The same core runs in the editor and in headless integration tests that advance full sessions programmatically, which makes it easier to catch regressions in balancing and flow before playing through builds by hand.
{{< /tech-insight >}}

---

## Professional Journey

### Technology & Strategy (T&S Engineering GmbH): Enterprise XR & Interface Engineering
**11/2022 â€“ 09/2024**
Software development for industrial monitoring applications and XR systems (VR/AR) in a consulting environment.

{{< tech-insight >}}
**Architecture & Refactor**
Helped redesign a complex VR scene-editing platform from the ground up. That work pushed me toward writing more pure C#/.NET and toward an architecture that stayed as independent from MonoBehaviour as possible, with the goal of improving SOLID compliance and keeping the code easier to test and reason about.
{{< /tech-insight >}}

### Indie Games & Web Tools (Gentleforge GmbH)
**01/2021 â€“ 07/2022**
Software development, game design, and prototyping for commercial releases and internal tools.

* **Fairyfail (Steam):** Core gameplay systems, UI components, and custom editor tooling.
* **Editor backend:** Designed and built a RESTful Node.js backend for level serialization, content management, and cloud storage.
* **Prototyping:** Built motion-driven gamification prototypes with the Nuitrack SDK and interactive health-education quiz applications in Angular.

{{< youtube 1cjGxvTlWjE >}}

### Frontend Development (MYNXG Services GmbH)
**01/2019 â€“ 12/2019**
Designed and developed a cross-platform IoT codebase using Nx monorepos for Angular web and NativeScript mobile applications.
---

## Background & Interactive Roots

### Escape Room Logic (GG Productions GmbH / Portalstation)
**2017 â€“ 2020**
Technical lead and programmer for the technical infrastructure behind interactive logic puzzles and escape rooms in DÃ¼sseldorf.

{{< tech-insight >}}
**Embedded Logic**
Programmed C++ firmware for Arduino, ESP32, and AVR-based puzzle components. Developed a central Unity/.NET session-management system with Modbus hardware control and RTSP video monitoring to coordinate sensors and actuators across the room.
{{< /tech-insight >}}

### Education
**2012 â€“ 2017**
B.Sc. in Media and Communication Computer Science, Rhine-Waal University. Final grade: 1.9.

---

## Game Development Archive

The projects below are a compact archive of game-development and game-jam work. They show how I approach collaboration, scope, design iteration, and interactive systems; the featured projects above are the best overview of my current software-development focus.

### Selected prototypes

* **Shiba Rush:** Unity 2D prototype built with a former Gentleforge collaborator. I handled the programming and technical iteration. [Read the post-mortem](/post/shiba-rush-post-mortem/) or [watch the prototype clip](https://www.youtube.com/watch?v=GOiULWwWgfg).
* **Deeper Learning:** A collectible book game built in three days for Ludum Dare, focused on scope management and complex logic under time pressure. [Play or download it](https://whoisnoahgames.itch.io/deeper-learning).
* **Was War Es Einmal:** A two-day Manasoup Game Jam project focused on a tight scope and mobile compatibility. [Play or download it](https://gentleforge.itch.io/was-war-es-einmal).
* **More game-jam work:** Earlier experiments and longer-running projects are collected at [mildlyentertaining.games](https://mildlyentertaining.games).

![Mildly Entertaining Games archive collage](/img/mildlyentertaininggames_collage_bg_color.webp#center)

