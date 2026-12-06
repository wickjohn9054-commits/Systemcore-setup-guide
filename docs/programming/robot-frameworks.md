---
sidebar_position: 2
title: Robot Frameworks
description: OpModeRobot, TimedRobot and Command Robot, and which to choose.
---

# Robot Framework Options

| Framework | Structure | Best for |
| --- | --- | --- |
| **OpModeRobot (recommended)** | One Robot class holds shared hardware and subsystems. Each autonomous, teleop or utility routine is its own OpMode class, found by annotation (Java). Only one OpMode is active at a time | Most teams; easy to add or swap modes |
| **TimedRobot** | Single Robot class with init, periodic and exit methods per mode | Simple robots; migrating existing code |
| **Command Robot** | Command-based (Commands v2, or v3 in Java) layered on the robot class | Complex robots with many mechanisms |

:::tip Which should I pick?

- Starting fresh: **OpModeRobot**, the WPILib recommendation.
- Porting a simple 2026 robot quickly: **TimedRobot**.
- Many mechanisms: **Command Robot**. See [Commands](/programming/commands).

:::

Next: [OpModes](/programming/opmodes).
