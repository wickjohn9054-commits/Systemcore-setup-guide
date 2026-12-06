---
sidebar_position: 2
title: Software and Tooling
description: 2026 roboRIO software vs 2027 Systemcore software, side by side.
---

# roboRIO vs Systemcore: Software and Tooling

| Area | 2026 (roboRIO) | 2027 (Systemcore) |
| --- | --- | --- |
| **Languages** | Java, C++, Python, LabVIEW | Java, C++, Python (RobotPy), Blockly |
| **Language versions** | Java 17 / C++20 | Java 25 / C++23 |
| **Robot framework** | TimedRobot, command-based | OpModeRobot (recommended), TimedRobot, Command Robot |
| **Commands** | Commands v2 | Commands v2 (cleaned up) plus Commands v3 (Java) |
| **Dashboards** | Shuffleboard, SmartDashboard, Glass, Elastic, AdvantageScope | Elastic, AdvantageScope, Glass |
| **Telemetry API** | SmartDashboard, SendableChooser | Telemetry, Tunables, Selectable |
| **NetworkTables** | NT3 and NT4 | NT4 only |
| **Driver Station** | NI Driver Station (Windows) | FIRST Driver Station (multi-platform) |
| **Path planning** | PathWeaver, Choreo, PathPlanner | Choreo, PathPlanner, Bline |
| **Vision** | CameraServer and AprilTag in core | Both are now vendordeps |
| **Namespaces** | `edu.wpi.first.*` / `frc::` | `org.wpilib.*` / `wpi::` |
| **Test mode** | Test | Renamed Utility |
| **Dev OS** | Windows, macOS, Linux | Windows 11 recommended, macOS, latest Ubuntu LTS; Arm64 installers |

:::warning Competition Driver Station must be Windows

The new FIRST Driver Station runs on Windows, macOS and Linux, but the one used **at competition must still be Windows**.

:::

:::info LabVIEW

LabVIEW is not in the 2027 language list. Java, C++, Python (RobotPy) and Blockly are.

:::

## Watch

:::tip Video

**[NEMC 2026: Systemcore Software, Preparing for the Transition](https://www.youtube.com/watch?v=xhw4nffTHlc)** (Jonah Bonner, FRC 6328 and Zach Harel, FTC 8110; YouTube). The software changes from roboRIO to Systemcore, explained by alpha testers.

:::

Next: [Wiring differences](/comparison/wiring-differences).
