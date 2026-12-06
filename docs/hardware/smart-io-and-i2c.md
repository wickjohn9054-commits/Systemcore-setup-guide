---
sidebar_position: 5
title: Smart I/O and I2C
description: Limits for the six Smart I/O ports and two I2C ports.
---

# Smart I/O and I2C

The Systemcore has **six Smart I/O ports** and **two I2C ports**. Each Smart I/O port is a 3-pin port (signal, 3.3 V, ground) that is configurable at runtime as digital, PWM, analog input, addressable LED or quadrature.

| Parameter | Smart I/O (x6) | I2C (x2) |
| --- | --- | --- |
| **Functions** | Digital in/out, PWM in/out, analog in, addressable LED\*, quadrature\* | I2C bus |
| **Speed / ADC** | 12-bit ADC, 0.0-3.3 V, up to 500 kS/s aggregate\* | 100 kHz default, 400 kHz fast mode |
| **Pull configuration** | 4.7 kohm pull-down | Internal pull-ups |
| **VOUT** | 3.3 V nominal; 1 A max shared with I2C | 3.3 V nominal; 1 A shared with Smart I/O |
| **Input levels** | Low 0.0-0.9 V; high 2.25 V typ\*; 24 V tolerant | Low 0.0-0.8 V; high 2.0 V min; 24 V tolerant |
| **Output** | 10 mA max signal; disabled on overcurrent | 14 mA pin limit |
| **PWM** | Min pulse 1 us\*; resolution up to 16 bit | - |
| **Connector** | Molex SL 171971-0003 | Molex SL 171971-0004 |

<small>\* In progress or subject to change in the source specification.</small>

## What this means for wiring

:::danger Limit switches go to the 3.3 V pin

With the 4.7 kohm **pull-down**, connect a limit or proximity switch between the **SIGNAL** pin and the **3.3 V** pin, not to ground. This is the reverse of roboRIO wiring.

:::

:::warning Analog range is 0 to 3.3 V

The ADC reads only 0-3.3 V. A 5 V sensor output exceeds the range; scale it or choose a 3.3 V sensor. Re-check every analog sensor carried over from a roboRIO robot.

:::

:::warning Shared 1 A budget

The 3.3 V VOUT on all Smart I/O and I2C ports shares **1 A**. See [Power](/hardware/power#power-rails).

:::

:::tip Plan the port budget early

Six ports go fast. Count Smart I/O needs during the [hardware audit](/onboarding) and move sensors to CAN where you can.

:::

## Connectors

Smart I/O, I2C and RSL use **gold-contact Molex SL** connectors. Do not mix gold and tin contacts. Part numbers are in [Wiring → Mating connectors](/setup/wiring#mating-connectors).

## Measured performance (alpha)

From team 1736's alpha testing, summarised in the [FIRST Wisconsin preview](/reference/wisconsin-preview):

- Encoder counts matched the roboRIO to within 1 count in 25,000 edges.
- Digital I/O round trip was 10 to 20 ms, slower than the roboRIO, which has an FPGA.

Both have improved since.
