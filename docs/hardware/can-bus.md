---
sidebar_position: 4
title: CAN Bus
description: The five CAN FD buses, termination, speeds and how to split devices.
---

# CAN Bus

The Systemcore has **five independent CAN FD buses** (the roboRIO had one).

| Parameter | Value |
| --- | --- |
| **Interfaces** | 5 unique, FD-capable, up to 8 Mbps |
| **Termination** | 120 ohm built in |
| **Protection** | Overvoltage +/- 24 V differential, +/- 58 V common mode; ESD +/- 30 kV |
| **Connector / wire** | Weidmuller 1825640000; 22 AWG, ferruled |
| **Wire colours** | H = yellow, L = green |
| **Linux interface names** | `can_s0`, `can_s1`, `can_s2`, `can_s3`, `can_s4` (alpha test repository) |

## Termination

Each bus has **120 ohm termination built in at the controller**, so the **far end of each chain needs the other terminator**. Without both ends terminated, communication becomes unreliable.

## Speed

:::info 8 Mbps capable, 5 Mbps in practice

All five buses are 8 Mbps CAN FD capable, but wiring and internal limits currently cap them at **5 Mbps**, and not every FRC product supports CAN FD. CAN FD only helps if the devices support it. The web UI shows bus status.

:::

## Plan your bus split

<figure className="doc-figure">
  <img src={require('@site/static/img/slides/slide16.png').default} alt="Slide 16: one mechanism per CAN bus" />
  <figcaption><b>Slide 16, FIRST Wisconsin Systemcore Preview.</b> Put each mechanism on its own CAN bus so a wiring fault disables one mechanism, not the whole robot.</figcaption>
</figure>

:::tip Fewer pins, more CAN

Smart I/O is scarce, so use CAN-based sensors (encoders, gyros, distance sensors) and motor controllers wherever you can.

:::

## In code

In 2027 code, every CAN device is addressed with a **`CANPort`** enum instead of an integer port number. See [Execution model](/programming/execution-model) and the [migration cheat sheet](/programming/migration).

:::note CANivore from 2028

From the FIRST Wisconsin preview: the CANivore stops being a legal CAN bus source in FRC from **2028**.

:::
