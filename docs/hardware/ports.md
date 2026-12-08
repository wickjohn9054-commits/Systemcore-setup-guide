---
sidebar_position: 2
title: Front-Panel Ports
description: Every Systemcore port, its function and its connector.
---

# Front-Panel Ports

<figure className="doc-figure">
  <img src={require('@site/static/img/official/systemcore.png').default} alt="Systemcore front panel with every port labelled" />
  <figcaption>Front panel with port labels: POWER, BRIDGE, LINK, CAN BUS 0-4, Ethernet, USB 0-3, I2C 0-1, SMART I/O 0-5 and RSL. Image: <a href="https://docs.wpilib.org/en/latest/docs/controls-overviews/control-system-hardware.html">WPILib documentation</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</figcaption>
</figure>

| Port | Qty | Function | Connector |
| --- | --- | --- | --- |
| **CONF** (beta / production units) | 1 | Config button. Hold it while powering on with USB-C connected to LINK to enter flash mode | Recessed push button |
| **POWER** | 1 | 5 to 26 V input; 18 AWG ferruled | Weidmuller 1825640000 (2-pos screw terminal) |
| **BRIDGE** | 1 | Power plus CAN over one cable; designed only for Motioncore | Molex Micro-Fit+ 206832-0401 |
| **CAN BUS 0-4** | 5 | Independent CAN FD buses; H yellow / L green; 120 ohm built in | Weidmuller 1825640000 (22 AWG ferruled) |
| **LINK** | 1 | USB-C device port (USB 2.0, data only). Used for flashing (see the flash-mode note below) | USB-C |
| **USB 0-3** | 4 | USB 3.0 host: cameras, flash drives, expansion | USB Type-A |
| **Ethernet** | 1 | Gigabit; FRC radio and programming | RJ45 |
| **SMART I/O 0-5** | 6 | Digital, PWM, analog-in, addressable LED\*, quadrature\* | Molex SL 171971-0003 (3-pin) |
| **I2C 0-1** | 2 | 100 kHz default, 400 kHz fast mode; 3.3 V supply | Molex SL 171971-0004 (4-pin) |
| **RSL** | 1 | Robot Signal Light output, 10 V, 100 mA max | Molex SL 171971-0002 (2-pin) |
| **M.2 (underside)** | 1 | PCIe 2.0 x1, A+E key, 30 mm modules; cover must be installed | M.2 A+E |

<small>\* In progress or subject to change in the source specification.</small>

## The CONF button

On beta and production units, a small **CONF** (config) button sits to the left of the **PWR/BRIDGE** connector. Its documented use is entering **flash mode**: hold CONF down while powering the unit with USB-C connected to LINK. Source: [SystemcoreTesting, Flash Mode](https://github.com/wpilibsuite/SystemcoreTesting#flash-mode).

<figure className="doc-figure">
  <img src={require('@site/static/img/official/systemcore-andymark.jpg').default} alt="Production Systemcore showing the CONF button left of PWR/BRIDGE" style={{maxWidth:'420px'}} />
  <figcaption>Production Systemcore. CONF is at top left, next to PWR/BRIDGE. Photo: <a href="https://andymark.com/products/limelight-systemcore">AndyMark</a>.</figcaption>
</figure>

:::warning How to enter flash mode depends on the unit

- **Alpha units:** if USB-C is attached to **LINK** before power is applied, the Systemcore boots into flash mode. Leave LINK unplugged at boot unless you intend to flash.
- **Beta / production units:** hold the **CONF** button while powering the unit with USB-C connected to LINK.

See [First boot and imaging](/setup/first-boot-and-imaging).

:::

:::warning BRIDGE is for Motioncore only

The BRIDGE port (labelled PWR/BRIDGE on production units) carries power plus CAN over one cable and is designed only for Motioncore. Do not use it for anything else.

:::

:::note M.2 cover

The M.2 slot is on the underside. The Systemcore must run with the **M.2 cover installed**, and the cover must be refitted after installing a module.

:::

:::note Alpha units

Alpha units have no port labels. Use the table and the labelled image above to identify ports.

<figure className="doc-figure">
  <img src="https://ik.imagekit.io/llimi/controlsystem/scunboxing.png" alt="Unboxed alpha Systemcore without port labels" />
  <figcaption>An unboxed alpha Systemcore, without port labels. Photo: Limelight, from the <a href="https://github.com/wpilibsuite/SystemcoreTesting">SystemcoreTesting</a> page.</figcaption>
</figure>

:::

Mating connector part numbers are in [Wiring → Mating connectors](/setup/wiring#mating-connectors).
