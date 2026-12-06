---
sidebar_position: 1
title: Execution Model
description: Where robot code runs on Systemcore, how CAN and I/O are handled, and silent timing changes.
---

# Execution Model

- Robot code runs on the **CM5 under Linux (PREEMPT_RT)**. There is **no FPGA**. The default OpMode period is **20 ms**.
- Time-critical I/O (PWM generation, quadrature, LED output), the IMU, display and fault monitoring run on the **RP2350**.
- CAN devices use five Linux CAN interfaces (`can_s0` to `can_s4`). You choose a **`CANPort`** for every device.
- Deploy over **Wi-Fi, Ethernet or USB**; GradleRIO builds and copies the program.
- The Java runtime defaults to the **ZGC** garbage collector.

:::danger Silent breaking change: timestamps

**Timestamps** for raw integers (`RobotController` getTime, `Now()`) are now in **nanoseconds**, not microseconds. Code that assumes microseconds will compile and run, but be wrong by a factor of 1000.

:::

:::caution Watch CPU and loop timing

With a Linux computer on board, teams can run vision and logging on the controller, but should still watch CPU use and loop timing.

:::

## Field coordinate frame

<figure className="doc-figure">
  <img src={require('@site/static/img/slides/slide38.png').default} alt="Slide 38: new field frame" />
  <figcaption><b>Slide 38, FIRST Wisconsin Systemcore Preview.</b> The new field frame: origin at the centre, rotated 180 degrees from the 2026 FRC convention.</figcaption>
</figure>

:::warning New field frame

The origin is at the **centre** of the field, rotated **180 degrees** from the 2026 FRC convention. Check any field-relative code and paths.

:::

Next: [Robot frameworks](/programming/robot-frameworks).
