---
sidebar_position: 3
title: Wiring Differences
description: The wiring changes new members hit on day one.
---

# Wiring Differences New Members Hit on Day One

:::danger Read this before touching a wire

These are the mistakes that carry over from roboRIO habits.

:::

## Limit and proximity switches

With the **4.7 kohm pull-down**, connect the switch between the **SIGNAL** pin and the **3.3 V** pin (**not to ground**).

## Analog sensors

The ADC reads only **0-3.3 V**. A 5 V sensor output exceeds the range; scale it or choose a 3.3 V sensor.

## Connectors

Smart I/O, I2C and RSL use **gold-contact Molex SL**. **Do not mix gold and tin contacts.**

## CAN

Five separate buses, each on a ferruled 22 AWG terminal. Each has **120 ohm termination built in at the controller**, so the far end of each chain needs the other terminator.

## Power

A dedicated **12 V Systemcore connector** exists on the CTRE PDP; PDH, PDP 2.0 and AMPD are also listed. Input wire is **18 AWG ferruled**.

## Quick reference

| Topic | roboRIO habit | Systemcore rule |
| --- | --- | --- |
| Limit switch | Signal to ground (pull-up) | Signal to **3.3 V** (pull-down) |
| Analog input | 0-5 V | **0-3.3 V** |
| Connectors | - | **Gold** Molex SL only on Smart I/O, I2C, RSL |
| CAN | 1 bus | **5 buses**, each terminated at the controller |
| Power wire | - | **18 AWG ferruled** |

The full wiring checklist is in [Setup → Wiring](/setup/wiring).
