---
sidebar_position: 1
title: Glossary
description: Terms used throughout the Systemcore guide.
---

# Glossary

| Term | Meaning |
| --- | --- |
| **CAN / CAN FD** | Controller Area Network: a two-wire shared bus (yellow = H, green = L) that carries commands and sensor data to smart devices. CAN FD is a faster variant (up to 8 Mbps) but only helps if devices support it. |
| **CANPort** | The enum used in 2027 code to choose which of the five CAN buses a device is on. Replaces integer CAN port numbers. |
| **CM5** | Raspberry Pi Compute Module 5: the Systemcore's host processor that runs Linux and robot code. |
| **I2C / SPI** | Short-range sensor buses. I2C is supported (two ports); the SPI API is removed in 2027. |
| **IMU** | Inertial measurement unit: gyroscope and accelerometer. Systemcore has a 400 Hz onboard IMU with fused yaw. |
| **CONF** | Config button on beta / production units, left of PWR/BRIDGE. Held at power-up with USB-C connected, it enters flash mode. |
| **LINK** | The Systemcore's USB-C device port, used for flashing. On alpha units a device attached at boot enters flash mode. |
| **NetworkTables 4** | The publish/subscribe data system used by dashboards. NT3 is no longer supported. |
| **OpMode** | In 2027, one selectable robot mode (an autonomous routine, a teleop configuration or a utility) implemented as its own class. |
| **Phoenix Tuner X** | CTR Electronics' PC app to update firmware, set CAN IDs, configure and test CTRE devices such as the Kraken X60. |
| **PREEMPT_RT** | A Linux kernel option that makes timing more predictable, which robot control loops need. |
| **PWM / DIO / AI** | Pulse-width modulation (servo or simple motor signals), digital input/output (switches), analog input (potentiometers). |
| **RP2350** | Raspberry Pi microcontroller that runs the Systemcore's real-time I/O, display, IMU and fault monitoring. |
| **RSL** | Robot Signal Light, driven directly by the Systemcore's RSL port. |
| **Smart I/O** | Systemcore's 3-pin reconfigurable ports (signal, 3.3 V, ground) that can act as digital, PWM, analog-in, LED or encoder pins. |
| **Termination** | A 120 ohm resistor at each physical end of a CAN bus. Without both ends terminated, communication becomes unreliable. Systemcore has one built in per bus. |
| **Utility mode** | The 2027 name for Test mode. |
| **Vendordep** | A vendor library (for example CTRE Phoenix 6, REV) added to a robot project as a dependency. |
| **VoltageOut** | A Phoenix 6 control request that applies a commanded voltage to the motor. It is open-loop: no speed or position feedback. |
