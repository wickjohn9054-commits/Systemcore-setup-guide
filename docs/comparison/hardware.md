---
sidebar_position: 1
title: Hardware Comparison
description: roboRIO 2 vs Systemcore, category by category, and what each difference means.
---

# roboRIO vs Systemcore: Hardware

| Category | roboRIO 2 | Systemcore | What it means |
| --- | --- | --- | --- |
| **Processor** | Dual-core A9 @ 667 MHz + FPGA | Quad-core A76 @ 2.4 GHz + RP2350 | Several times the CPU headroom; timing-critical I/O moves to the RP2350 |
| **RAM / storage** | 512 MB / 16 GB | 4 GB / 16 GB eMMC | Large logs and on-board vision become practical |
| **OS** | NI Linux Real-Time | LIMELIGHT OS (Linux 6.6, PREEMPT_RT) | Web dashboard, SSH and SFTP |
| **CAN** | 1 bus | 5 buses, FD, up to 8 Mbps | Split devices across buses |
| **Digital / PWM / analog** | 10 DIO + 10 PWM + 4 AI, more on MXP | 6 Smart I/O, any function per port | Plan the port budget early |
| **Analog range** | 0 - 5 V | 0 - 3.3 V | Re-check every analog sensor |
| **Logic / default pull** | 3.3 V, 5 V tolerant; pull-ups | 3.3 V, 24 V tolerant; 4.7 kohm pull-down | Limit switches go to the 3.3 V pin |
| **Relay outputs** | 4 | None (API removed) | Use a CAN/PWM controller or relay module |
| **SPI / RS-232 / MXP** | Yes | No | ADIS/SPI gyros unsupported; use the onboard IMU |
| **I2C** | 1 + MXP | 2 independent ports | 4-pin Molex SL connectors |
| **USB** | 2 host (USB 2.0) | 4 host (USB 3.0) + USB-C LINK | Bandwidth and 2 A power shared |
| **Network** | 10/100; no Wi-Fi | Gigabit; Wi-Fi + Bluetooth 5.0 | Still uses the competition radio |
| **Display / LEDs** | Status LEDs | OLED + 3 LEDs | Faster field debugging |
| **Expansion** | MXP | M.2 PCIe, BRIDGE (Motioncore), USB Expansion Hub | BRIDGE is for Motioncore only |
| **Input power** | about 7 - 16 V | 5 - 26 V buck-boost | Rides through deeper voltage sag |
| **Recovery** | Imaging tool over USB/Ethernet | Flash mode: USB-C at power-up (alpha) or hold CONF at power-up (beta / production) | Different imaging workflow |

:::note roboRIO figures

The roboRIO column uses roboRIO 2.0 values as commonly published by NI/FIRST. They are not part of the Limelight spec; **verify before distributing to students**.

:::

## What this means in practice

- **More headroom, more responsibility.** With a Linux computer on board, teams can run vision and logging on the controller, but should still watch CPU use and loop timing.
- **Fewer pins, more CAN.** Smart I/O is scarce, so use CAN-based sensors (encoders, gyros, distance sensors) and motor controllers wherever you can.
- **Code must be ported.** Imports change, several APIs are removed and some behaviours change silently. See the [migration cheat sheet](/programming/migration).

Next: [Software comparison](/comparison/software).
