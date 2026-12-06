# Systemcore Setup Guide (FRC 2027)

A start-to-finish documentation site for FRC teams setting up the Limelight Systemcore, the controller that replaces the roboRIO from the 2027 season. Read it once, front to back, and you can image a Systemcore and run your first robot code on it.

**Read the docs:** https://wickjohn9054-commits.github.io/Systemcore-setup-guide/ (published by GitHub Actions from `main`).

## What's inside

| Section | Topic |
|---|---|
| Getting Started | Reading plan, what Systemcore is, the six things that matter most, background and new-member checklist |
| Hardware | Architecture, ports, power and brownout, CAN, Smart I/O and I2C, indicators, full specifications |
| roboRIO vs Systemcore | Hardware, software and wiring differences, removed APIs |
| Setup | Bill of materials, software, wiring, mating connectors, first boot and imaging, networking |
| Programming | Execution model, OpModes, Commands v3, telemetry, 2026 to 2027 migration cheat sheet |
| Kraken X60 Bench Test | Safety, wiring, Phoenix Tuner X, VoltageOut from robot code, troubleshooting |
| Onboarding, Troubleshooting, FAQ | Team migration plan, common problems, quick answers |
| Reference | Glossary, caveats, sources, video library, FIRST Wisconsin preview, resources |

## Also in this repo

- [Systemcore_Guide.docx](Systemcore_Guide.docx): the original guide the site is built from.
- [slides/FIRST_Wisconsin_Systemcore_Preview.pdf](slides/FIRST_Wisconsin_Systemcore_Preview.pdf): FIRST Wisconsin Systemcore Preview, presented by Sam Freund, originally created by Chris Gerth and Cole Hunt.

## Working on the docs

The site is built with [Docusaurus](https://docusaurus.io/). Pages live in `docs/`, the sidebar in `sidebars.js`, images in `static/img/`.

```bash
npm install
npm start        # live preview at http://localhost:3000/Systemcore-setup-guide/
npm run build    # production build into build/ (fails on broken links)
```

Each page has an **Edit this page** link that opens it on GitHub.

## Related

For the VH-109 robot radio and access point setup, see the separate VH-109 Radio Setup Guide repository.

Systemcore, WPILib 2027 and vendor libraries are still changing. Check the sources before each build season.
