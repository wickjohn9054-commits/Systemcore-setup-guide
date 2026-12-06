---
sidebar_position: 1
title: Overview
description: Take a Kraken X60 from an unopened box to a spinning motor, safely, in VoltageOut mode.
---

# Kraken X60 Bench Test: Overview

This section takes you from an unopened box to a spinning motor, safely. Do it **on a bench with a mentor present**, with the motor **unloaded and clamped**.

## What you are testing

The **Kraken X60** is a brushless motor with a built-in **TalonFX** controller from CTR Electronics. It is controlled over CAN with the **Phoenix 6** library and configured with **Phoenix Tuner X**.

**VoltageOut** is the simplest control request: you command a voltage (for example 2.0 V) and the controller applies it. There is no speed or position feedback, which makes it ideal for a first test.

| Kraken X60 reference (verify against the CTRE datasheet) | Value |
| --- | --- |
| Nominal supply | 12 V |
| Free speed (typical) | about 6000 RPM |
| Stall torque (typical) | about 7.09 N\*m at about 366 A |
| Interface | CAN (H/L), power V+ / V- |

## Two paths

:::warning Systemcore support for CTRE tools is still evolving

Phoenix 6 and Tuner X support for Systemcore in 2027 depends on CTRE's 2027 release. The final procedure could not be confirmed from the sources used for this guide.

So this section gives two paths:

- **Path A** (Tuner X with a CAN adapter, no Systemcore) is the proven way to prove the motor works.
- **Path B** (robot code on Systemcore) is the 2027 workflow; check CTRE's 2027 documentation for exact class and `CANPort` names.

:::

```mermaid
flowchart LR
  S[Safety and equipment] --> W[Wiring]
  W --> A["Path A: Phoenix Tuner X + CAN adapter"]
  W --> B["Path B: VoltageOut from robot code on Systemcore"]
  A --> R[Results and troubleshooting]
  B --> R
```

## Steps

1. [Safety and equipment](/kraken-test/safety-and-equipment)
2. [Wiring](/kraken-test/wiring)
3. [Path A: Phoenix Tuner X](/kraken-test/tuner-x)
4. [Path B: robot code](/kraken-test/robot-code)
5. [Results, troubleshooting and what to record](/kraken-test/results)
