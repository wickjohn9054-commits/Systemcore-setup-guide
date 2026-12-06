---
sidebar_position: 3
title: Power and Brownout
description: Power input, internal power rails, current budgets and brownout behaviour.
---

# Power and Brownout

## Power input

| Parameter | Value |
| --- | --- |
| **Architecture** | Buck-boost |
| **Voltage range** | 5-26 V (6S nominal); 4.5-35 V survivability |
| **Power consumption** | 6 W idle; 40 W maximum |
| **Undervoltage lockout** | 3.69 V\* |
| **Reverse polarity / ESD** | Protected / +/- 30 kV air and contact (IEC 61000-4-2) |
| **Connector / wire** | Weidmuller 1825640000; 18 AWG, ferruled |

Because it uses a buck-boost regulator with a 5 to 26 V input (roboRIO 2: about 7 to 16 V), the Systemcore rides through deeper voltage sag.

## Power rails

A single buck-boost regulator produces a **10 V primary rail** that feeds every other rail. Each rail has overcurrent protection; faults are reported through robot telemetry, the OLED display and the STATUS LED.

| Rail | Feeds | Limit / behaviour |
| --- | --- | --- |
| **10 V primary** | All rails below | Input 5-26 V; survives 4.5-35 V; reverse-polarity protected |
| **5 V compute (+3.3 V aux)** | CM5 and auxiliary logic | Internal |
| **5 V USB** | 4 USB host ports | 2 A shared; VOUT disabled on fault, cleared on power cycle |
| **3.3 V M.2** | M.2 module | 3 A |
| **3.3 V IO / I2C** | Smart I/O and I2C VOUT pins | **1 A shared** across all I/O and I2C ports; disabled on fault |
| **10 V RSL** | Robot Signal Light | 100 mA; disabled on fault |

:::warning Why the 1 A budget matters

Many powered 3.3 V sensors on Smart I/O and I2C ports add up quickly. **Count the current of every sensor you plan to connect before wiring.** Keep total 3.3 V sensor load under 1 A and USB devices under 2 A.

:::

## Brownout

| Parameter | Value |
| --- | --- |
| **Brownout threshold** | Configurable; spec lists both 6 V nominal\* and 6.3 V (provisional) |
| **Brownout restoration** | 7.5 V (configurable\*) |
| **Brownout behaviour** | PWM and digital outputs disabled\*. Brownout protection was disabled in Alpha Image 157 |

:::caution Brownout values are not final

The spec gives two thresholds (6 V and 6.3 V), and brownout protection was **disabled in Alpha Image 157**. Verify brownout behaviour on your own robot as part of the [onboarding plan](/onboarding).

:::

## Powering the Systemcore on a robot

- A dedicated **12 V Systemcore connector** exists on the CTRE PDP; PDH, PDP 2.0 and AMPD are also listed.
- Input wire is **18 AWG ferruled**: BLK (-) / RED (+).
- Reverse polarity is protected, but the **PWR LED stays off** if the polarity is reversed.

<small>\* In progress or subject to change in the source specification.</small>
