# MATGRAPH — 3D BJJ Positional Graph & Gameplan PWA

An offline-first, mobile-installable (Android & iOS PWA) 3D interactive graph of Brazilian Jiu-Jitsu positions, guards, controls, takedowns, passes, sweeps, escapes, and submissions.

## Key Features
- **Comprehensive 201-Node / 646-Transition Default BJJ Encyclopedia:** Covers Standing/Takedowns, Closed/Open/Half/Butterfly/DLR/RDLR/SLX/X/K-Guard/Spider/Lasso/Worm/50-50/Inverted Guards, Modern Passing Systems, Dominant Pins, Controls/Entanglements (Saddle/411, Outside Ashi, Backside 50/50, Front Headlock, Kimura Trap, Crucifix, Truck, Crab Ride, Wrist Ride), Escapes, and 48 Submissions—split cleanly by Top/Bottom & Offense/Defense perspective.
- **Interactive 3D Tactical Force Graph:** Built with Three.js + `d3-force-3d` featuring distinct 3D geometries per node type, belt/tactical minimal styling, A-Game brass halo rings, animated directional flow particles, smooth camera fly-to, and 1-hop / 2-hop Focus Neighborhood Mode.
- **Offline Local-First Storage (IndexedDB):** All edits, custom nodes, custom node types, transitions, personal notes, mastery levels, and compressed local photos stay saved directly on your phone.
- **Smart BJJ Utilities:**
  - **Alias-Aware Instant Search** (`411`, `Honey Hole`, `SLX`, `DLR`, `RNC`, `Upa`, `Bolo`, etc.)
  - **Route / Path Finder** with multi-route computation, 3D glowing route visualization, and step-by-step camera walkthrough
  - **Random Drill / Quiz Prompt** testing positional recall and opponent-reaction counters
  - **YouTube Player & Offline Photos:** Embedded YouTube player with timestamp support + direct YouTube launch, plus compressed offline photo/diagram attachments
  - **JSON Backup & Subgraph Sharing:** Export/import full backups or share a single system (e.g., your Half Guard or A-Game) with training partners

## Development
```bash
npm install
npm run dev
```

## Verification & Production Build
```bash
npm run verify-data
npm run build
```

## Deploying to GitHub Pages
A GitHub Actions workflow is included at `.github/workflows/deploy.yml`.
1. Push this repository to GitHub on branch `main`.
2. In GitHub repo **Settings → Pages**, set **Source** to **GitHub Actions**.
3. On Android Chrome, tap **Install App**; on iOS Safari, tap **Share → Add to Home Screen**.
