---
sidebar_position: 4
title: Commands v2 and v3
description: Command-based programming in 2027 and how Commands v3 differs from v2.
---

# Command-Based Programming in 2027

| Topic | Commands v2 | Commands v3 (Java, new) |
| --- | --- | --- |
| **Model** | Subsystems and Command objects run by the CommandScheduler | Coroutine-style commands; Mechanisms replace Subsystems |
| **Mode handling** | Manual cancel and rebind | Three scopes (command, OpMode, global); OpMode-bound commands cancel automatically |
| **State machines** | Hand-written or composed | Built-in declarative state machine API |
| **Safety** | Runtime | Compile-time checks; unsafe commands blocked while disabled |
| **Status** | Cleaned up; some classes removed | Alpha-stage; docs still being written |

:::caution Commands v3 is alpha

Commands v3 is Java only and alpha-stage; docs are still being written.

:::

## Learn more

:::tip Video

**[NEMC 2026: WPILib Commands v3, Imperative Control with Coroutines](https://www.youtube.com/watch?v=a2VEwqxuYTM)** (Sam Carlberg, WPILib; YouTube). Commands v3, presented by the WPILib developer who wrote it.

:::

- [Commands v3 design document](https://github.com/wpilibsuite/allwpilib/blob/main/design-docs/commands-v3.md)
- [Commands v3 Championship talk](https://www.chiefdelphi.com/t/wpilib-commands-v3-championship-conference/519702) (Chief Delphi thread)

Next: [Telemetry and tools](/programming/telemetry-and-tools).
