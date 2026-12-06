---
sidebar_position: 6
title: Migration Cheat Sheet
description: Every 2026 to 2027 API change in one table.
---

# API Migration Cheat Sheet (2026 to 2027)

Start by importing your 2026 project with the **VS Code importer**. It rewrites package names and many API renames. Then work through this table for what's left.

:::tip Archive first

Keep 2026 and 2027 code on **separate Git branches**. Archive 2026 code on its own branch before importing.

:::

| 2026 | 2027 / Systemcore |
| --- | --- |
| `edu.wpi.first.*` (Java), `frc::` (C++) | `org.wpilib.*`, `wpi::` (importer rewrites most of it) |
| `robotInit()` | `Robot()` constructor |
| MotorController `set()`, `StopMotor()` | `setThrottle()`, `Disable()` |
| XboxController, PS4Controller, ... | Single Gamepad class (individual classes restored in Alpha 7) |
| SmartDashboard, SendableChooser, Sendable | Telemetry, Tunables, Selectable |
| NT3 / pynetworktables | NT4 only / pyntcore |
| Test mode | Utility mode |
| DriverStation static class | Split into MatchState and RobotState |
| Integer CAN port numbers | `CANPort` enum on all CAN device classes |
| ChassisSpeeds, 'speeds' naming | 'velocities' naming (ChassisVelocities) |
| Camel-case constants and enum values | ALL_CAPS for constants, including enum values |
| Rotation2d `getDegrees()`, `getRadians()` | Returns a wrapped angle (**silent breaking change**) |
| Timestamps in microseconds | Nanoseconds for raw integer timestamps (**silent breaking change**) |
| AprilTagFields, CameraServer in core | Vendordeps; AprilTag fields in the Fields class |
| Python camelCase | snake_case |
| GoogleTest (C++) | Catch2 |
| MotorControllerGroup | Removed; use followers or composition |
| RamseteController | LTV Unicycle Controller |
| Shuffleboard / SmartDashboard / PathWeaver / RobotBuilder | Removed; use Elastic, AdvantageScope, Glass, Choreo, PathPlanner, Bline |

:::danger Silent breaking changes

These compile fine but change behaviour. Audit them by hand:

- **Rotation2d** `getDegrees()` / `getRadians()` now return a **wrapped** angle.
- Raw integer **timestamps** are in **nanoseconds**, not microseconds.
- The **field frame** origin is at the centre, rotated 180 degrees from 2026 (see [Execution model](/programming/execution-model#field-coordinate-frame)).

:::

<figure className="doc-figure">
  <img src={require('@site/static/img/slides/slide33.png').default} alt="Slide 33: what the importer fixes" />
  <figcaption><b>Slide 33, FIRST Wisconsin Systemcore Preview.</b> What the 2027 project importer fixes for you, and what it leaves for you to fix.</figcaption>
</figure>

## Porting checklist

From the [onboarding plan](/onboarding), phase 3:

- [ ] Import the project
- [ ] Fix compile errors using the cheat sheet
- [ ] Move CAN devices to `CANPort`
- [ ] Replace [removed APIs](/comparison/removed-apis)
- [ ] Convert dashboards to Telemetry / Tunables
- [ ] Swap 2026 vendordeps for 2027 versions

See also: [New for 2027 / changelog](https://docs.wpilib.org/en/latest/docs/yearly-overview/yearly-changelog.html).
