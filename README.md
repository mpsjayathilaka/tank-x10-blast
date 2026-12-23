# Tank x10 Blast

Artillery math-multiplier browser & Android game built with HTML5 Canvas + Capacitor 6.

## Live Play (PWA)
Once GitHub Pages is enabled (Settings -> Pages -> Source: **GitHub Actions**), play at:
`https://mpsjayathilaka.github.io/tank-x10-blast/`

## Features
- 10 Campaign Levels across 5 Biomes (`desert`, `canyon`, `glacier`, `twilight`, `volcano`)
- Clean Classic **Standard missiles + FURY triple volley**
- Special Boss Mechanics (Weak-Point Cores, Regenerating Shields, Rotating Wind Fans, Laser Barriers)
- Combo Meter & Fever Mode with auto slow-zoom cinematic camera
- Dynamic Weather & Wind Meter (`sandstorm`, `snow`, `rain`)
- Replay / Ghost Best Shot (per-stage golden dotted trajectory arc)
- Endless Waves, Seeded Daily Challenge, 7-Day Login Streak, 4 Tank Skins, 4 Upgrades, Daily Missions & 6 Rank Badges
- Built-in **Auto-Update Checker** powered by `www/version.json`

## How to Release Updates (Auto-Update on Game Start)
1. Edit `www/index.html` to add new levels or features.
2. Bump `"version"` and `"releaseNotes"` inside `www/version.json` (and update `APP_VERSION` inside `www/index.html`).
3. Push to `main`.
4. GitHub Actions automatically deploys the new web build to **GitHub Pages** and compiles a fresh `Tank-x10-Blast.apk` to **GitHub Releases**.
5. Players opening the game automatically see the **Update Available** banner on start!
