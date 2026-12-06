---
sidebar_position: 3
title: Background Knowledge
description: What a robot controller does, the key terms, and what every new member should know.
---

# Background Knowledge

A new member does not need to be an electrical engineer, but these ideas come up every day. If a term in a later page is unfamiliar, return here or check the [glossary](/reference/glossary).

## What a robot controller does

The controller is the robot's brain. It:

- reads the Driver Station (gamepads, enable/disable state),
- runs the team's program about **50 times per second (every 20 ms)**,
- reads sensors, and
- sends commands to motor controllers.

On the Systemcore the program runs on the **CM5** under Linux; the **RP2350** generates the precise signals for the Smart I/O pins, runs the IMU and manages fault reporting. See [Architecture](/hardware/architecture).

## Key terms

The terms you will meet most often are below. The full list is in the [glossary](/reference/glossary).

| Term | Meaning |
| --- | --- |
| **CAN / CAN FD** | Controller Area Network: a two-wire shared bus (yellow = H, green = L) that carries commands and sensor data to smart devices. CAN FD is a faster variant (up to 8 Mbps) but only helps if devices support it. |
| **Termination** | A 120 ohm resistor at each physical end of a CAN bus. Without both ends terminated, communication becomes unreliable. Systemcore has one built in per bus. |
| **Smart I/O** | Systemcore's 3-pin reconfigurable ports (signal, 3.3 V, ground) that can act as digital, PWM, analog-in, LED or encoder pins. |
| **OpMode** | In 2027, one selectable robot mode (an autonomous routine, a teleop configuration or a utility) implemented as its own class. |
| **Vendordep** | A vendor library (for example CTRE Phoenix 6, REV) added to a robot project as a dependency. |

## Knowledge checklist for a new member

Before working on the robot, you should be able to do each of these.

| Area | You should be able to... |
| --- | --- |
| **Electrical safety** | Identify the battery, 120 A main breaker, branch breakers and wire gauges; never wire with power on. |
| **CAN basics** | Explain daisy-chaining, termination, device IDs, and why duplicate IDs break a bus. |
| **Linux basics** | Use SSH/SFTP to log into the controller and read a log (the Systemcore runs Linux). |
| **Java basics** | Read a class with fields, a constructor and methods; build and deploy with Gradle. |
| **Git** | Clone, branch, commit and push; keep 2026 and 2027 code on separate branches. |

:::danger Electrical safety

Never wire with power on. Disconnect the battery and switch off the main breaker first.

:::
