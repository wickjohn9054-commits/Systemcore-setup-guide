---
sidebar_position: 1
title: Architecture
description: How the Systemcore splits work between the CM5 host and the RP2350 real-time subsystem.
---

# Systemcore Architecture

The Systemcore splits work between two processors:

- The **CM5 is the host.** It runs Linux and the robot program and directly handles USB, Ethernet, PCIe, I2C and CAN.
- The **RP2350 is a real-time subsystem.** It handles the Smart I/O ports, display, IMU and fault monitoring.

The host loads firmware into the RP2350's SRAM on **every boot**, which guarantees the two always match.

<figure className="doc-figure">
  <img src={require('@site/static/img/figures/block-diagram.png').default} alt="Systemcore block diagram" />
  <figcaption><b>Figure 3.</b> Systemcore block diagram (simplified from the Limelight specification).</figcaption>
</figure>

## Who does what

| | Raspberry Pi CM5 (host) | Raspberry Pi RP2350 (real-time I/O) |
| --- | --- | --- |
| **Runs** | LIMELIGHT OS (Linux 6.6 with PREEMPT_RT) and your robot code | Firmware only, loaded by the host every boot |
| **Handles** | USB, Ethernet, I2C, PCIe, CAN, robot code | Smart I/O, display, IMU, fault monitoring |

Full processor details are in [Specifications](/hardware/specifications#processors).

## Software stack

<figure className="doc-figure">
  <img src={require('@site/static/img/figures/software-stack.png').default} alt="Systemcore software stack" />
  <figcaption><b>Figure 4.</b> Systemcore software stack, from team code down to the real-time firmware.</figcaption>
</figure>

:::info No FPGA

Unlike the roboRIO, there is no FPGA. Timing-critical I/O (PWM generation, quadrature, LED output) moves to the RP2350. See [Execution model](/programming/execution-model).

:::

## In this section

- [Front-panel ports](/hardware/ports)
- [Power rails and brownout](/hardware/power)
- [CAN bus](/hardware/can-bus)
- [Smart I/O and I2C](/hardware/smart-io-and-i2c)
- [Indicators, display and peripherals](/hardware/indicators-and-peripherals)
- [Full specifications](/hardware/specifications)
