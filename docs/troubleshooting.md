---
sidebar_position: 9
title: Troubleshooting
description: Common Systemcore problems and what to check, gathered from across this guide.
---

# Troubleshooting

Common problems gathered from across this guide. Each answer links to the page with details.

## Power and boot

### PWR LED is off

No power or **reverse polarity**. Reverse polarity is protected, but the PWR LED stays off. Check the POWER terminal: BLK (-) / RED (+), 18 AWG ferruled. See [Power](/hardware/power).

### STATUS LED is solid red

There is an uncleared fault, brownout protection, or a display fault. Faults are also reported through robot telemetry and the OLED display. Each rail has overcurrent protection: check the [power rails](/hardware/power#power-rails) for an overloaded rail (for example more than 1 A on 3.3 V IO / I2C, or more than 2 A on USB).

### USB devices stopped working

The 5 V USB rail is limited to **2 A shared**. On a fault, VOUT is disabled and is **cleared on power cycle**. Reduce USB load and power-cycle.

### Sensors on Smart I/O or I2C lost power

The 3.3 V IO / I2C rail has a **1 A shared** budget and is disabled on fault. Count sensor current. See [Power](/hardware/power#power-rails).

### Systemcore boots into flash mode unexpectedly

On an alpha unit, a USB-C device was attached to **LINK** at power-up. On a beta / production unit, the **CONF** button was held at power-up. Unplug LINK, release CONF and power-cycle. See [Ports](/hardware/ports).

### The OLED screen is blank

The screen turns off after **1 minute**. Tap or shake the Systemcore to wake it.

## Connecting

### Odd connection problems on the robot radio

Turn on **Enable SystemCore Mode** on the VH-109. Without it most things work, but you get odd connection problems. See [First boot and imaging](/setup/first-boot-and-imaging#step-5-set-up-the-radio-and-driver-station).

### Can't find the controller's address

The Ethernet IP is shown on the OLED. Over USB it is `172.28.0.1` (Windows) or `172.29.0.1` (Linux / macOS); over the built-in Wi-Fi it is `172.30.0.1`. The web interface is at `robot.local`. See [Connecting and networking](/setup/connecting-and-networking).

## Wiring and sensors

### Limit switch always reads the same value

Signal pins have a **4.7 kohm pull-down**. Connect the switch between SIGNAL and **3.3 V**, not ground. See [Wiring differences](/comparison/wiring-differences).

### Analog sensor reads maxed out

The ADC reads only **0-3.3 V**. A 5 V sensor output exceeds the range; scale it or choose a 3.3 V sensor.

### Intermittent CAN errors

Poor crimps, long stubs, missing termination, or devices on the wrong bus. Each bus is terminated at the controller; the far end needs one more terminator. See [CAN bus](/hardware/can-bus).

## Code

### Vendor library won't load

2026 vendor JSONs do not work with 2027. Use the [2027 vendor library links](https://github.com/wpilibsuite/SystemcoreTesting#vendor-libraries).

### Timing or angles are wrong after porting

Check the silent breaking changes: raw integer timestamps are now **nanoseconds**, Rotation2d `getDegrees()` / `getRadians()` return a **wrapped** angle, and the **field frame** changed. See [Migration](/programming/migration).

### Code deploys but the motor is idle

Wrong CAN ID/bus in code, OpMode not selected, or robot disabled.

## Kraken X60 / CTRE

See the full [Kraken X60 troubleshooting table](/kraken-test/results#troubleshooting).

:::tip Still stuck?

Check the [SystemcoreTesting discussions](https://github.com/wpilibsuite/SystemcoreTesting/discussions) and the `#systemcore` channel on the [Unofficial FRC Discord](http://discord.gg/frc). Watch the [Systemcore in the Wild panel](https://www.youtube.com/watch?v=vAV3OSycQvU) for real problems alpha teams ran into.

:::
