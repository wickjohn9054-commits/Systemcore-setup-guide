---
sidebar_position: 6
title: Results and Troubleshooting
description: Expected results, troubleshooting and what to record after the Kraken X60 test.
---

# Results and Troubleshooting

## Expected results

| Check | Expected |
| --- | --- |
| **Device visible in Tuner X** | Appears with a green firmware border; CAN ID unique |
| **Shaft response** | Spins smoothly in both directions; speed rises with voltage (roughly proportional while unloaded) |
| **Current draw (unloaded)** | Low; a sudden jump with no load suggests a mechanical or wiring problem |
| **On disable** | Motor coasts or brakes per its neutral mode; no motion at 0 V |
| **Bus health** | No CAN errors; utilisation low with one device |

## Troubleshooting

| Symptom | Likely cause and action |
| --- | --- |
| **Motor not visible in Tuner X** | CAN H/L swapped, missing or double terminator, loose ferrule, no power, wrong bus, or no CAN adapter selected |
| **Visible but does not spin** | Not enabled, duplicate CAN ID, wrong firmware year (use Phoenix 6), or 0 V commanded |
| **Spins the wrong way** | Invert the motor in configuration; do not swap power leads |
| **Breaker trips on enable** | Short or mechanical jam; stop and inspect wiring and shaft |
| **Intermittent CAN errors** | Poor crimps, long stubs, missing termination, or devices on the wrong bus |
| **Code deploys but motor is idle** | Wrong CAN ID/bus in code, OpMode not selected, or robot disabled |

:::danger Breaker trips

If a breaker trips on enable, **stop**. Disable, disconnect power, and inspect wiring and the shaft before trying again.

:::

## What to record

- Tuner X screenshot showing firmware version, CAN ID and device name.
- Voltage vs speed at 2, 4 and 6 V (unloaded) and the supply current at each.
- The final wiring photo and the CAN ID / bus assignment table for the team.

| Commanded voltage | Speed (unloaded) | Supply current |
| --- | --- | --- |
| 2 V | | |
| 4 V | | |
| 6 V | | |

More fixes: [Troubleshooting](/troubleshooting).
