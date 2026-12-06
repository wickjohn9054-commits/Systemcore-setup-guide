---
sidebar_position: 3
title: OpModes
description: The OpMode lifecycle and a minimal Java skeleton.
---

# OpModes

In 2027, an **OpMode** is one selectable robot mode (an autonomous routine, a teleop configuration or a utility) implemented as its own class.

## Lifecycle

```mermaid
flowchart LR
  A[Selection] --> B[Construction]
  B --> C["start()"]
  C --> D["periodic() every period"]
  D --> E["close()"]
  B -. selected but disabled .-> F["disabledPeriodic()"]
```

| Stage | What happens |
| --- | --- |
| **Selection** | The Driver Station lists the OpModes the program publishes; pick an autonomous and a teleop OpMode, or use match mode. |
| **Construction** | The OpMode constructor receives the shared Robot object. `robotInit()` no longer exists; use the Robot constructor. |
| **Run** | `start()`, `periodic()` at the OpMode period, and `disabledPeriodic()` while selected but disabled. |
| **Cleanup** | `close()` is called when the OpMode is deselected or finishes. |
| **Registration** | Java uses `@Autonomous`, `@Teleop` and `@Utility` on classes in the Robot class's package or subpackages. |

:::info robotInit() is gone

Put one-time setup in the **Robot constructor** instead of `robotInit()`.

:::

## Minimal Java skeleton

:::caution Illustrative only

Imports, helper classes and exact signatures must be checked against the 2027 Javadoc and the official OpMode template.

:::

```java title="Robot.java"
// Robot.java - shared hardware and subsystems
public class Robot extends OpModeRobot {
  public final Drivetrain drivetrain = new Drivetrain();

  public Robot() {
    /* create shared hardware once, e.g. CAN devices on a CANPort */
  }
}
```

```java title="opmode/DriveForwardAuto.java"
@Autonomous(name = "Drive Forward", group = "Basic")
public class DriveForwardAuto extends PeriodicOpMode {
  private final Robot robot;
  private final Timer timer = new Timer();

  public DriveForwardAuto(Robot robot) {
    this.robot = robot;
  }

  @Override
  public void start() {
    timer.start();
  }

  @Override
  public void periodic() {
    if (!timer.hasElapsed(2.0)) {
      robot.drivetrain.drive(0.5, 0.0, 0.0);
    }
  }

  @Override
  public void close() {
    robot.drivetrain.stop();
  }
}
```

### How it works

1. `Robot` creates shared hardware **once** in its constructor.
2. `@Autonomous` registers `DriveForwardAuto` so the Driver Station lists it as **"Drive Forward"** in the **"Basic"** group.
3. The constructor receives the shared `Robot`.
4. `start()` starts a timer; `periodic()` drives forward for 2 seconds.
5. `close()` stops the drivetrain when the OpMode ends or is deselected.

Further reading: [WPILib OpMode framework](https://docs.wpilib.org/en/latest/docs/software/basic-programming/opmodes.html).

Next: [Commands](/programming/commands).
