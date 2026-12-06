---
sidebar_position: 3
title: Wiring
description: Wiring requirements checklist and mating connector part numbers.
---

# Wiring

:::danger Power off

Wire with the battery **disconnected** and the main breaker **off**.

:::

Wire power, radio and RSL per the FRC wiring guide. Before you power up, check every item below.

## Wiring requirements checklist

- [ ] **Power** wire to POWER: 18 AWG, ferruled; BLK (-) / RED (+). Reverse polarity is protected but the PWR LED stays off.
- [ ] **CAN** wires: 22 AWG, ferruled; H = yellow, L = green; one pair per bus (0 to 4). Terminate the far end of each chain.
- [ ] **Smart I/O, I2C and RSL**: gold Molex SL connectors only.
- [ ] **Current budget**: keep total 3.3 V sensor load under 1 A and USB devices under 2 A.
- [ ] **M.2 cover** installed before running.
- [ ] **USB-C LINK** unplugged at boot unless you intend to flash.

See also: [Wiring differences from the roboRIO](/comparison/wiring-differences).

## Mating connectors

| Port | On-board | Mating connector / terminal | Extension connector / terminal |
| --- | --- | --- | --- |
| **I/O** | Molex SL 171971-0003 | 50579403 / 16021115 (bag) or 16021111 (reel) | 701070002 / 16020117 or 16020116 |
| **I2C** | Molex SL 171971-0004 | 50579404 / 16021115 or 16021111 | 701070003 / 16020117 or 16020116 |
| **RSL** | Molex SL 171971-0002 | 50579402 / 16021115 or 16021111 | 701070001 / 16020117 or 16020116 |
| **Bridge** | Molex Micro-Fit+ 206832-0401 | 2064610400 / 206460 series (gold only) | 2159220401 / 215953 series (gold only) |

:::warning Gold only

Do not mix gold and tin contacts. The Bridge connector parts are gold only.

:::

Next: [First boot and imaging](/setup/first-boot-and-imaging).
