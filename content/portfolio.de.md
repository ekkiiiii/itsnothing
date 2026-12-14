---
title: "Portfolio"
date: 2026-03-09
author: "Jan-Erik"
aliases:
  - /about-me/
---

{{< portfolio-hero >}}

---

## Aktuelle Projekte

### Meowdieval Tactics (Unity / C#)

Meowdieval Tactics ist ein taktischer Autobattler in Entwicklung. Ich arbeite an Game Design und Programmierung, aktuell mit Schwerpunkt auf Adventure Mode, den Content-Pipelines fÃ¼r Dialoge, Quests und Maps sowie dem webbasierten Editor, mit dem diese Inhalte erstellt werden.

{{< portfolio-facts label="Meowdieval-Tactics-Projektfakten" >}}
**Rolle:** Game Design und Programmierung im Teamprojekt

**Technologien:** Unity, C#, Steamworks, Google Play Games Services, Neon Functions (Node.js / TypeScript), PostgreSQL

**Schwerpunkte:** Adventure Mode, Content-Pipelines fÃ¼r Dialoge, Quests und Maps, webbasierter Editor, Ranked-Backend

**Status:** In Entwicklung
{{< /portfolio-facts >}}

{{< screenshot-gallery title="Meowdieval-Tactics-Screenshot-Galerie" src1="/img/meowdieval/battle-large.webp" caption1="Automatische Kämpfe mit einer Prise Physik-Chaos" src2="/img/meowdieval/adventure-floor-1.webp" caption2="Adventure-Mode-Karte" src3="/img/meowdieval/quest-offer.webp" caption3="Quest-Dialog" >}}

[Zur Projektvorstellung](/post/meowdieval-tactics-project-introduction/)

### matchpicks.de (React / TypeScript)

matchpicks.de ist eine Fullstack-Webplattform zum Tippen von Sportergebnissen fÃ¼r kleinere Sport- und Amateurligen. Von Grund auf eigenstÃ¤ndig entwickelt, von der initialen Systemarchitektur Ã¼ber das State-Management bis hin zum Deployment.

[Besuche matchpicks.de](https://matchpicks.de)

{{< matchpicks-demo >}}

{{< screenshot-gallery title="Matchpicks-Screenshot-Galerie" src1="/img/matchpicks-dashboard-overview.webp" caption1="Dashboard-Ãœbersicht: die zentrale Startseite fÃ¼r Spieler mit aktiven Ligen und offenen Picks." src2="/img/matchpicks-picks-page.webp" caption2="Picks-Seite: der Hauptbereich fÃ¼r Spieler mit Picks, Tabellen, eigenen Tipps und Einstellungen." src3="/img/matchpicks-league-command-center.webp" caption3="League Command Center: eine Admin-Ansicht fÃ¼r den Ãœberblick Ã¼ber den Fortschritt jeder Liga pro Woche." src4="/img/matchpicks-integrity-dashboard.webp" caption4="Integrity Dashboard: eine Konfliktansicht zum Vergleichen von Datenquellen und AuflÃ¶sen von Abweichungen." src5="/img/matchpicks-sports-data-management.webp" caption5="Sports Data Management: der Verwaltungsbereich fÃ¼r Ligen, Saisons, SpielplÃ¤ne, Ergebnisse, Scraper und AktivitÃ¤tslog." >}}

{{< article-series series="matchpicks" >}}
{{< /article-series >}}

### Video Store Manager (Unity / C#)
PersÃ¶nliches Unity-Projekt: eine kleine Management-Simulation rund um einen VHS-Videoverleih, vor allem ein Spielplatz fÃ¼r Architektur und automatisierte Tests, kein kommerzielles Release.

{{< screenshot-gallery title="Video Store Manager Screenshot-Galerie" src1="/img/video-store-manager-01-living-store-simulation.webp" caption1="Laufende Ladensimulation: Kunden, Mitarbeiter, Zeit und Ladensysteme laufen zusammen." src2="/img/video-store-manager-02-employees-specialize.webp" caption2="Spezialisierte Mitarbeiter: Das Personal teilt Kundenservice und Warenlagerung auf." src3="/img/video-store-manager-04-stock-handling-from-storage.webp" caption3="Waren aus dem Lager: Ein Mitarbeiter holt Titel aus dem Lager als Teil des Ladenablaufs." src4="/img/video-store-manager-06-inventory-and-market-catalog.webp" caption4="Inventar und Markt: Die Katalogansicht unterstÃ¼tzt das Durchsuchen, Kaufen und Verwalten von Filmtiteln." src5="/img/video-store-manager-06-store-operations-30-days.webp" caption5="Ladenbetrieb Ã¼ber 30 Tage: Kundenaufkommen, Vermietungen, ausgeliehene Titel und Ã¼berfÃ¤llige RÃ¼ckgaben." src6="/img/video-store-manager-07-customer-analytics-30-days.webp" caption6="Kundenanalyse: Zufriedenheit, Wartezeit, LoyalitÃ¤t und wiederkehrende Kunden im Zeitverlauf." src7="/img/video-store-manager-08-employee-workload-30-days.webp" caption7="Mitarbeiterauslastung: Leerlauf- und Arbeitszeit Ã¼ber den Verlauf der Simulation." src8="/img/video-store-manager-09-research-timeline-30-days.webp" caption8="Forschungszeitleiste: Entdeckte Eigenschaften und Forschungsereignisse nach Tagen." >}}

{{< article-series series="video-store-manager" >}}
{{< /article-series >}}

{{< tech-insight >}}
**Technischer Ãœberblick**
Die Codebasis trennt Simulationslogik von der Darstellung, damit Wirtschaft, Personal, Inventar und Kundenverhalten wachsen kÃ¶nnen, ohne ein Netz aus Szenenreferenzen. Spielregeln liegen in reinem C# mit schmalen Service-Grenzen; Unity Ã¼bernimmt Rendering, Input und die Pixel-Art-OberflÃ¤che. Derselbe Kern lÃ¤uft im Editor und in Headless-Integrationstests, die komplette Sessions programmatisch voranschreiben, sodass sich Fehler in Balancing und AblÃ¤ufen eher finden, bevor man Builds von Hand durchspielt.
{{< /tech-insight >}}

---

## Beruflicher Weg

### Technology & Strategy (T&S Engineering GmbH): Enterprise XR & Interface Engineering
**11/2022 â€“ 09/2024**
Softwareentwicklung fÃ¼r industrielle Monitoring-Anwendungen und XR-Systeme (VR/AR) im Consulting-Umfeld.

{{< tech-insight >}}
**Architektur & Refactor**
Mitwirkung am grundlegenden Redesign einer komplexen VR-Szene-Editing-Plattform. Dabei bin ich stÃ¤rker in reines C#/.NET eingestiegen und habe auf eine Architektur hingearbeitet, die mÃ¶glichst unabhÃ¤ngig von MonoBehaviour bleibt, um SOLID besser einzuhalten und den Code einfacher testbar und nachvollziehbar zu machen.
{{< /tech-insight >}}

### Indie-Games & Web-Tools (Gentleforge GmbH)
**01/2021 â€“ 07/2022**
Softwareentwicklung, Game-Design und Prototyping fÃ¼r kommerzielle Releases und interne Tools.

* **Fairyfail (Steam):** Core-Gameplay-Systeme, UI-Komponenten und eigene Editor-Tools.
* **Editor-Backend:** Entwurf und Implementierung eines RESTful-Node.js-Backends fÃ¼r Level-Serialisierung, Content-Verwaltung und Cloud-Speicher.
* **Prototyping:** Entwicklung bewegungsgesteuerter Gamification-Prototypen mit dem Nuitrack SDK sowie interaktiver webbasierter Quiz-Anwendungen im Gesundheitsbereich mit Angular.

{{< youtube 1cjGxvTlWjE >}}

### Frontend-Entwicklung (MYNXG Services GmbH)
**01/2019 â€“ 12/2019**
Entwurf und Entwicklung einer plattformÃ¼bergreifenden IoT-Codebasis mit Nx-Monorepos fÃ¼r Angular-Web- und NativeScript-Mobile-Anwendungen.

---

## Hintergrund & Interaktive Wurzeln

### Escape-Room-Logik (GG Productions GmbH / Portalstation)
**2017 â€“ 2020**
Technical Lead und Programmierer fÃ¼r die technische Infrastruktur interaktiver Logik-RÃ¤tsel und Escape Rooms in DÃ¼sseldorf.

{{< tech-insight >}}
**Embedded-Logik**
Programmierung von C++-Firmware fÃ¼r Arduino-, ESP32- und AVR-basierte RÃ¤tsel-Komponenten. Entwicklung eines zentralen Unity/.NET-Session-Management-Systems mit Modbus-Hardwaresteuerung und RTSP-VideoÃ¼berwachung zur Koordination von Sensoren und Aktoren im Raum.
{{< /tech-insight >}}

### Ausbildung
**2012 â€“ 2017**
B.Sc. Medien- und Kommunikationsinformatik an der Hochschule Rhein-Waal. Abschlussnote: 1,9.

---

## Game Jams & Side Projects

### Shiba Rush (Side Project)
{{< youtube GOiULWwWgfg >}}
PersÃ¶nliches Projekt mit Fokus auf Code und Design. [Den Post-Mortem findest du hier.](/post/shiba-rush-post-mortem/)

### Deeper Learning (Ludum Dare 2021)
![Deeper Learning Gif](/img/deeperlearning.gif#center)
Ein Sammel-Spiel rund um BÃ¼cher, entstanden in drei Tagen. Ein Experiment in Scope-Management und komplexer Logik unter Zeitdruck.

### Was War Es Einmal (2021)
![Was War Es Einmal Gif](/img/waswareseinmal.gif#center)
Entwickelt fÃ¼r den Manasoup Game Jam (2 Tage). Fokus auf einen schlanken Scope und Mobile-KompatibilitÃ¤t.

### Mildly Entertaining Games & Archiv
Eine Sammlung Ã¤lterer Game-Jam-Experimente und Langzeit-Projekte wie *The Side Effects of Life in Space* findest du auf [mildlyentertaining.games](https://mildlyentertaining.games).

![Mildly Entertaining Games Collage](/img/mildlyentertaininggames_collage_bg_color.webp#center)
