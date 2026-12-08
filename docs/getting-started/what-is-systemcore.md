---
sidebar_position: 2
title: What is Systemcore?
description: Executive summary of the Systemcore controller, the six things that matter most, and key specs at a glance.
---

# What is Systemcore?

<figure className="doc-figure">
  <img src={require('@site/static/img/official/systemcore.png').default} alt="Official render of the Limelight Systemcore" />
  <figcaption>The Limelight Systemcore. Image: <a href="https://docs.wpilib.org/en/latest/docs/controls-overviews/control-system-hardware.html">WPILib documentation</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</figcaption>
</figure>

The Systemcore is the Limelight-built robot controller used in FRC from the 2027 season. WPILib describes it as a controller **powered by a Raspberry Pi Compute Module 5 (CM5)** that **uses a Raspberry Pi RP2350 for reconfigurable I/O**.

It replaces the NI roboRIO's Zynq (CPU plus FPGA) design with a much faster general-purpose Linux computer plus a small dedicated real-time I/O microcontroller. Per WPILib, it includes built-in ports for CAN, I2C, USB, Ethernet and reconfigurable I/O for PWM, digital and analog inputs, plus LEDs, a display and an onboard IMU.

## Photos of the real unit

<div className="row">
  <div className="col col--6 margin-bottom--md">
    <figure className="doc-figure" style={{margin:0}}>
      <img src="https://ik.imagekit.io/llimi/controlsystem/tophousingcrop" alt="Photo of an alpha Systemcore top housing" />
      <figcaption><b>Alpha Systemcore.</b> Alpha units have no port labels. Photo: Limelight, from the <a href="https://github.com/wpilibsuite/SystemcoreTesting">SystemcoreTesting</a> page.</figcaption>
    </figure>
  </div>
  <div className="col col--6 margin-bottom--md">
    <figure className="doc-figure" style={{margin:0}}>
      <img src="https://github.com/user-attachments/assets/82149596-f0b2-470d-be5e-3c5dd2cd9cc0" alt="Photo of a beta Systemcore" />
      <figcaption><b>Beta Systemcore.</b> Photo: Limelight, from the <a href="https://github.com/wpilibsuite/SystemcoreTesting">SystemcoreTesting</a> page.</figcaption>
    </figure>
  </div>
</div>

## Six things that matter most

1. **A real computer, not just a controller.** Quad-core 2.4 GHz Cortex-A76, 4 GB RAM and 16 GB eMMC running LIMELIGHT OS (Linux 6.6, PREEMPT_RT), with Wi-Fi, Bluetooth 5.0, four USB 3.0 ports and gigabit Ethernet.
2. **Five CAN FD buses (up to 8 Mbps)** instead of one. Devices are addressed with a `CANPort` in 2027 code. See [CAN bus](/hardware/can-bus).
3. **Only six Smart I/O ports.** Each is a 3-pin port configurable at runtime as digital, PWM, analog input, addressable LED or quadrature. See [Smart I/O and I2C](/hardware/smart-io-and-i2c).
4. **3.3 V logic.** Analog input range is 0 to 3.3 V, and signal pins have a 4.7 kohm pull-down, so limit switches must connect the signal pin to the 3.3 V pin. See [wiring differences](/comparison/wiring-differences).
5. **A new programming model.** OpMode framework, Commands v3 (Java), `org.wpilib` / `wpi::` packages, Telemetry and Tunables, NetworkTables 4 only, Java 25 and C++23. See [Programming](/programming/execution-model).
6. **Several roboRIO-era APIs are gone** (Relay, SPI, interrupts, DMA, analog output, Servo class). Shuffleboard, SmartDashboard, PathWeaver and RobotBuilder are removed. See [removed APIs](/comparison/removed-apis).

## At a glance

| Parameter | Systemcore |
| --- | --- |
| **Host processor** | Raspberry Pi CM5, quad-core Cortex-A76 @ 2.4 GHz |
| **Real-time I/O processor** | Raspberry Pi RP2350, dual Cortex-M33 @ 150 MHz |
| **Memory / storage** | 4 GB LPDDR4X / 16 GB eMMC |
| **CAN** | 5 buses, CAN FD, up to 8 Mbps, 120 ohm termination built in |
| **Smart I/O / I2C** | 6 reconfigurable ports / 2 I2C ports |
| **Input power** | 5 to 26 V (6S nominal); 6 W idle, 40 W maximum |
| **Size / weight** | 135.5 x 71.5 x 28.13 mm; 215 g |

<figure className="doc-figure">
  <img src={require('@site/static/img/figures/capacity-comparison.png').default} alt="Capacity comparison between roboRIO 2 and Systemcore" />
  <figcaption><b>Figure 2.</b> Key capacity differences between the roboRIO 2 and the Systemcore (roboRIO values are published reference figures).</figcaption>
</figure>

## Watch before you continue

:::tip Videos

- **[Systemcore Introduction Video, Sam Freund](https://www.youtube.com/watch?v=xY0FvZbelJE)** (YouTube). A short hardware walkthrough of the Systemcore. **Watch this first.**
- **[SystemCore Field Test](https://www.youtube.com/watch?v=cXwYJDwPa0U)** (YouTube). A short clip of a test robot running on the Field Management System (2025).

:::

## Buying one

From the [FIRST Wisconsin preview](/reference/wisconsin-preview): sales opened 18 November to registered teams, one per team at $550. A second unit comes free in the Kit of Parts, and more units go on sale late 2026 or early 2027. See [2026 Systemcore pricing and availability](https://community.firstinspires.org/2026-systemcore-pricing-and-availability).

### Where to buy: AndyMark

The Systemcore is sold by **AndyMark** (part am-6000).

👉 **[Buy the Limelight Systemcore on AndyMark](https://andymark.com/products/limelight-systemcore)**

<figure className="doc-figure">
  <img src={require('@site/static/img/official/systemcore-andymark.jpg').default} alt="Production Limelight Systemcore with labelled ports, including CONF" style={{maxWidth:'420px'}} />
  <figcaption>Production (beta) Limelight Systemcore with port labels. Note the <b>CONF</b> button left of PWR/BRIDGE. Photo: <a href="https://andymark.com/products/limelight-systemcore">AndyMark product page</a>.</figcaption>
</figure>

| Option | Price (USD) |
| --- | --- |
| 2 GB RAM | $450 |
| 4 GB RAM | $550 |

:::warning Currently sold out

As of December 2026 the AndyMark page shows the Systemcore as **sold out**, with "estimated back in stock" and no date. Purchases are limited to **one per team**. Check the [product page](https://andymark.com/products/limelight-systemcore) for current stock.

:::

:::note 2 GB vs 4 GB

The specifications in this guide (4 GB LPDDR4X) describe the 4 GB unit. AndyMark also lists a 2 GB option.

:::
