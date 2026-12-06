---
sidebar_position: 5
title: Telemetry and Tools
description: Telemetry, Tunables, Selectable, dashboards and on-controller tools.
---

# Telemetry, Dashboards and Tools

## Telemetry APIs

**Telemetry, Tunables and Selectable** replace SmartDashboard, Sendable and SendableChooser. NetworkTables 4 is the only supported version.

| 2026 | 2027 |
| --- | --- |
| SmartDashboard | Telemetry |
| Sendable | Tunables |
| SendableChooser | Selectable |
| NT3 / pynetworktables | NT4 only / pyntcore |

## Dashboards and tools

| Tool | Use it for |
| --- | --- |
| **Elastic** | Driver dashboards |
| **AdvantageScope** | Log review |
| **Glass** and **OutlineViewer** | NetworkTables debugging |
| **Systemcore web dashboard, SSH and SFTP** | Status, logs and file access (hosted by LIMELIGHT OS) |
| **SysId, WPIcal** | Included WPILib tools |
| **Choreo / PathPlanner / Bline** | Path planning |

:::tip Video

**[Package Installation Tutorial (30 s, official)](https://player.vimeo.com/video/1095497571)** (Vimeo). How to install packages such as Elastic, AdvantageScope and CANivore support on the Systemcore.

:::

Next: [Migration cheat sheet](/programming/migration).
