---
slug: /
sidebar_position: 1
title: Introduction
description: A start-to-finish guide for FRC teams setting up the Limelight Systemcore, the controller that replaces the roboRIO from the 2027 season.
---

import Link from '@docusaurus/Link';

# Systemcore Setup Guide

**A research and implementation guide for new team members.** The Systemcore is the Limelight-built robot controller used in FRC from the 2027 season. This guide takes you from "what is it?" to an imaged controller running your first robot code and spinning a Kraken X60 on the bench.

<figure className="doc-figure">
  <img src={require('@site/static/img/official/systemcore.png').default} alt="Official render of the Limelight Systemcore front panel" />
  <figcaption><b>Figure 1.</b> The Limelight Systemcore front panel, ports and indicators. Image: <a href="https://docs.wpilib.org/en/latest/docs/controls-overviews/control-system-hardware.html">WPILib documentation</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</figcaption>
</figure>

:::warning Alpha hardware and software

Systemcore hardware and WPILib 2027 are in **alpha**. Items marked **(verify)** must be checked against final documentation. Check the [sources](/reference/sources) before each build season.

:::

## Who this is for

| Item | Detail |
| --- | --- |
| **Audience** | Newly hired / newly joined programming and electrical team members, and the mentors onboarding them |
| **Compiled** | 25 November 2026 |
| **Primary sources** | Limelight Systemcore specification (rev. 10/1/2025, alpha); WPILib 2027 documentation (Systemcore Introduction); FIRST Wisconsin Systemcore Introduction video; Systemcore Crash Course Workshop slides; CTR Electronics Phoenix 6 documentation |
| **Status** | Hardware and WPILib 2027 are in alpha. Items marked (verify) must be checked against final documentation. |

## Where to start

<div className="row">
  <div className="col col--6 margin-bottom--md">
    <div className="card padding--md">
      <h3>🧭 New to Systemcore?</h3>
      <p>Start with <Link to="/getting-started/what-is-systemcore">What is Systemcore?</Link> and the <Link to="/getting-started/background">background and glossary</Link>.</p>
    </div>
  </div>
  <div className="col col--6 margin-bottom--md">
    <div className="card padding--md">
      <h3>🔌 Setting one up?</h3>
      <p>Go to <Link to="/setup/bill-of-materials">Setup</Link>: parts, software, wiring, then <Link to="/setup/first-boot-and-imaging">first boot and imaging</Link>. WPILib's official path is <Link to="/setup/zero-to-motion">Zero to Motion</Link>.</p>
    </div>
  </div>
  <div className="col col--6 margin-bottom--md">
    <div className="card padding--md">
      <h3>💻 Porting 2026 code?</h3>
      <p>Read <Link to="/programming/execution-model">Programming</Link> and keep the <Link to="/programming/migration">migration cheat sheet</Link> open.</p>
    </div>
  </div>
  <div className="col col--6 margin-bottom--md">
    <div className="card padding--md">
      <h3>⚙️ First motor test?</h3>
      <p>Follow the <Link to="/kraken-test/">Kraken X60 bench test</Link> with a mentor present.</p>
    </div>
  </div>
</div>

## What's in this guide

| Section | What you will learn |
| --- | --- |
| [Getting Started](/getting-started/how-to-use) | Reading plan, the six things that matter most, background knowledge and a new-member checklist |
| [Hardware](/hardware/architecture) | Architecture, ports, power rails, CAN, Smart I/O, I2C, LEDs, display and full specifications |
| [roboRIO vs Systemcore](/comparison/hardware) | Hardware, software and wiring differences, and the APIs removed in 2027 |
| [Setup](/setup/bill-of-materials) | Bill of materials, software, wiring, mating connectors, first boot, imaging and networking |
| [Programming](/programming/execution-model) | Execution model, OpModes, Commands v3, telemetry and the 2026 to 2027 migration |
| [Kraken X60 Bench Test](/kraken-test/) | A safe, step-by-step first test of a Kraken X60 in VoltageOut mode |
| [Onboarding Plan](/onboarding) | A phased migration and training plan for the team |
| [Troubleshooting](/troubleshooting) and [FAQ](/faq) | Fixes for common problems and quick answers |
| [Reference](/reference/glossary) | Glossary, caveats, sources, video library and the FIRST Wisconsin preview slides |

## Also in this repository

- **The original guide** as a Word document: [`Systemcore_Guide.docx`](https://github.com/wickjohn9054-commits/Systemcore-setup-guide/raw/main/Systemcore_Guide.docx).
- **FIRST Wisconsin Systemcore Preview slides** (PDF), presented by Sam Freund, originally created by Chris Gerth and Cole Hunt: [`slides/FIRST_Wisconsin_Systemcore_Preview.pdf`](https://github.com/wickjohn9054-commits/Systemcore-setup-guide/blob/main/slides/FIRST_Wisconsin_Systemcore_Preview.pdf). See the [summary page](/reference/wisconsin-preview).

:::tip Related

For the VH-109 robot radio and access point setup, see the separate VH-109 Radio Setup Guide repository.

:::
