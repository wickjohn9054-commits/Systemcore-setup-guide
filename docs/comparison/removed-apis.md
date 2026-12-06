---
sidebar_position: 4
title: Removed and Changed APIs
description: Hardware APIs removed or changed in WPILib 2027, and what to use instead.
---

# Removed or Changed Hardware APIs

| Removed / changed in WPILib 2027 | Typical replacement |
| --- | --- |
| Relay, analog output | CAN / PWM controllers or relay module; Smart I/O as PWM or digital output |
| SPI and SPI sensors (ADIS16448, ADIS16470, ADXL345, ADXRS450) | Onboard IMU, CAN or I2C sensors, third-party IMUs |
| Analog gyro, built-in accelerometer | Onboard IMU |
| DMA, interrupts, digital glitch filter, analog trigger, ultrasonic | Software filtering (Debouncer), Smart I/O inputs, CAN sensors |
| Nidec Brushless, Jaguar, Servo class | REV Servo Hub / Servo Power Module, PWM drivers library |
| Talon and VictorSP classes | Removed (not legal for the 2027 season) |
| PWM motor controllers | Moved into the new drivers library (Alpha 7) |

## Removed tools

**Shuffleboard, SmartDashboard, PathWeaver and RobotBuilder** are removed. Use Elastic and AdvantageScope for dashboards and Choreo, PathPlanner or Bline for paths.

## Other notable changes

- **RamseteController** is replaced by the **LTV Unicycle Controller** ([WPILib docs](https://docs.wpilib.org/en/latest/docs/software/advanced-controls/trajectories/ltv.html)).
- **`MotorController.set()`** is renamed **`setThrottle()`**.
- **MotorControllerGroup** is removed; use followers or composition.

:::caution API status changes between alphas

The status of individual APIs changed between alphas. Check the **'New for 2027'** and **'Known Issues'** pages for the release you use. See the full [migration cheat sheet](/programming/migration).

:::
