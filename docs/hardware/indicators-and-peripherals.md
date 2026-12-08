---
sidebar_position: 6
title: Indicators and Peripherals
description: LEDs, OLED display, IMU, USB, Ethernet, M.2, RSL and LINK.
---

# Indicators and Peripherals

## Status LEDs

| LED | State | Meaning |
| --- | --- | --- |
| **PWR** | Solid green | Normal |
| | Off | No power or reverse polarity |
| **MODE** | Solid yellow | Disabled |
| | Blinking yellow | Enabled |
| | Off | No power |
| **STATUS** | Solid red | Uncleared fault, brownout protection or display fault |
| | Off | No faults |

:::tip Healthy controller

A healthy, disabled Systemcore shows **PWR solid green**, **MODE solid yellow** and **STATUS off**.

:::

## OLED display

A **128 x 64 monochrome, 0.96 in** OLED shows the IP address, faults, team number and version numbers\*.

<figure className="doc-figure">
  <img src={require('@site/static/img/slides/slide17.png').default} alt="Slide 17: OLED screen and status lights" />
  <figcaption><b>Slide 17, FIRST Wisconsin Systemcore Preview.</b> The OLED screen and status lights. The screen turns off after 1 minute; tap or shake the Systemcore to wake it.</figcaption>
</figure>

:::note Screen is blank?

The screen turns off after **1 minute**. Tap or shake the Systemcore to wake it.

:::

## IMU

**400 Hz** quaternion, fused robot yaw, 3-axis accelerometer (+/- 4 to 32 g), 3-axis gyro (+/- 125 to 4000 dps). It replaces the analog gyro, built-in accelerometer and SPI gyros (ADIS16448, ADIS16470, ADXRS450) of the roboRIO era.

:::caution IMU drift (alpha)

In team 1736's alpha test, the onboard IMU drifted about **5 degrees in 2 minutes** of normal driving (12 degrees with heavy spinning). It has improved since. Check IMU orientation during [verification](/onboarding).

:::

## Other peripherals

| Item | Key specifications |
| --- | --- |
| **USB host (x4)** | USB 3.0 SuperSpeed; 5 Gbps total shared; 2 A VOUT shared |
| **Ethernet** | 1 Gbps max with autonegotiation; ESD +/- 30 kV |
| **PCIe M.2** | A+E key, 30 mm modules; PCIe 2.0; 3 A VOUT; must run with M.2 cover installed |
| **RSL** | 10 V nominal, 100 mA max (Molex SL 171971-0002) |
| **LINK (USB-C)** | USB 2.0 High-Speed, data only. Alpha: a device attached at boot enters flash mode. Beta / production: hold CONF at power-up |
| **Wireless** | Dual-band 802.11ac; Bluetooth 5.0 / BLE |

## Expansion

- **M.2 PCIe** module slot (underside).
- **BRIDGE** for Motioncore only.
- **USB Expansion Hub** (REV Expansion Hub over USB).

<small>\* In progress or subject to change in the source specification.</small>
