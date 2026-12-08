---
sidebar_position: 7
title: Full Specifications
description: Complete Systemcore specification tables from the Limelight spec and WPILib 2027 docs.
---

# Full Specifications

Source: Limelight Systemcore Specifications (6/15/2025, updated 6/24/25 and 10/1/25); WPILib 2027 documentation. Items marked \* are in progress or subject to change.

## Physical and mechanical

| Parameter | Value |
| --- | --- |
| **Weight** | 215 g (0.475 lb) |
| **Dimensions** | 135.5 mm x 71.5 mm x 28.13 mm (5.3 x 2.8 x 1.1 in) |
| **Mounting** | 4 corner holes, 4.5 mm diameter; spacing 128 mm x 64 mm (from the drawing) |
| **Enclosure** | Aluminum bottom housing, ABS/PC top housing |
| **Conformal coating** | Applied to the primary PCB |
| **Operating temperature** | Pending certification |
| **Storage temperature** | 0 C to 70 C\* |
| **Operating humidity** | 10 % to 90 % RH, non-condensing\* |
| **Debris mitigation** | Raised geometry around every connector; top housing surrounds each connector and contacts the PCB edge |

## Processors

| | Raspberry Pi CM5 (host) | Raspberry Pi RP2350 (real-time I/O) |
| --- | --- | --- |
| **CPU** | Quad-core Cortex-A76 @ 2.4 GHz (BCM2712) | Dual-core Cortex-M33 @ 150 MHz |
| **Memory** | 512 KB L2 per core, 2 MB shared L3; 4 GB LPDDR4X-4267 | 520 KB SRAM |
| **Storage** | 16 GB eMMC | None (firmware loaded by host every boot) |
| **GPU** | VideoCore VII @ 800 MHz; OpenGL ES, Vulkan | - |
| **Wireless** | Dual-band 802.11ac; Bluetooth 5.0 / BLE | - |
| **OS** | LIMELIGHT OS: Linux 6.6 with PREEMPT_RT | Firmware only |
| **Handles** | USB, Ethernet, I2C, PCIe, CAN, robot code | Smart I/O, display, IMU, fault monitoring |

## Power input and brownout

| Parameter | Value |
| --- | --- |
| **Architecture** | Buck-boost |
| **Voltage range** | 5-26 V (6S nominal); 4.5-35 V survivability |
| **Power consumption** | 6 W idle; 40 W maximum |
| **Undervoltage lockout** | 3.69 V\* |
| **Brownout threshold** | Configurable; spec lists both 6 V nominal\* and 6.3 V (provisional) |
| **Brownout restoration** | 7.5 V (configurable\*) |
| **Brownout behaviour** | PWM and digital outputs disabled\*. Brownout protection was disabled in Alpha Image 157 |
| **Reverse polarity / ESD** | Protected / +/- 30 kV air and contact (IEC 61000-4-2) |
| **Connector / wire** | Weidmuller 1825640000; 18 AWG, ferruled |

More on rails and budgets: [Power and brownout](/hardware/power).

## CAN bus

| Parameter | Value |
| --- | --- |
| **Interfaces** | 5 unique, FD-capable, up to 8 Mbps |
| **Termination** | 120 ohm built in |
| **Protection** | Overvoltage +/- 24 V differential, +/- 58 V common mode; ESD +/- 30 kV |
| **Connector / wire** | Weidmuller 1825640000; 22 AWG, ferruled |
| **Linux interface names** | can_s0, can_s1, can_s2, can_s3, can_s4 (alpha test repository) |

## Smart I/O and I2C

See [Smart I/O and I2C](/hardware/smart-io-and-i2c) for the full table and wiring guidance.

## USB, Ethernet, M.2, RSL, LINK, IMU and display

| Item | Key specifications |
| --- | --- |
| **USB host (x4)** | USB 3.0 SuperSpeed; 5 Gbps total shared; 2 A VOUT shared |
| **Ethernet** | 1 Gbps max with autonegotiation; ESD +/- 30 kV |
| **PCIe M.2** | A+E key, 30 mm modules; PCIe 2.0; 3 A VOUT; must run with M.2 cover installed |
| **RSL** | 10 V nominal, 100 mA max (Molex SL 171971-0002) |
| **LINK (USB-C)** | USB 2.0 High-Speed, data only. Alpha: a device attached at boot enters flash mode. Beta / production: hold CONF at power-up |
| **IMU** | 400 Hz quaternion, fused robot yaw, 3-axis accel (+/- 4 to 32 g), 3-axis gyro (+/- 125 to 4000 dps) |
| **OLED display** | 128 x 64 monochrome, 0.96 in. Shows IP, faults, team number, version numbers\* |
| **PWR LED** | Solid green = normal; off = no power or reverse polarity |
| **MODE LED** | Solid yellow = disabled; blinking yellow = enabled; off = no power |
| **STATUS LED** | Solid red = uncleared fault, brownout protection or display fault; off = no faults |

:::caution Ratings pending

Operating temperature and shock / vibration ratings are not yet published.

:::
