---
sidebar_position: 10
title: FAQ
description: Quick answers to common Systemcore questions.
---

# Frequently Asked Questions

<details>
<summary><b>What is the Systemcore?</b></summary>

The Limelight-built robot controller used in FRC from the 2027 season, replacing the roboRIO. It is powered by a Raspberry Pi CM5 and uses a Raspberry Pi RP2350 for reconfigurable I/O. See [What is Systemcore?](/getting-started/what-is-systemcore)

</details>

<details>
<summary><b>How much does it cost and how do I get one?</b></summary>

Sales opened 18 November to registered teams: one per team at $550. A second unit comes free in the Kit of Parts, and more units go on sale late 2026 or early 2027. See [pricing and availability](https://community.firstinspires.org/2026-systemcore-pricing-and-availability).

It is sold by [AndyMark](https://andymark.com/products/limelight-systemcore): 2 GB for $450 or 4 GB for $550, one per team. As of December 2026 it is **sold out** there; check the page for restock.

</details>

<details>
<summary><b>Can I use my 2026 robot code?</b></summary>

Not unchanged. Import it with the VS Code importer, which rewrites package names and many API renames, then fix the rest with the [migration cheat sheet](/programming/migration).

</details>

<details>
<summary><b>Do my 2026 vendor libraries work?</b></summary>

No. 2026 vendor JSONs do not work with 2027. Use 2027-compatible vendordeps.

</details>

<details>
<summary><b>Can I still use Shuffleboard or SmartDashboard?</b></summary>

No. Shuffleboard, SmartDashboard, PathWeaver and RobotBuilder are removed. Use Elastic, AdvantageScope and Glass for dashboards, and Choreo, PathPlanner or Bline for paths.

</details>

<details>
<summary><b>Which languages are supported?</b></summary>

Java (25), C++ (23), Python (RobotPy) and Blockly.

</details>

<details>
<summary><b>Can I run the Driver Station on a Mac or Linux?</b></summary>

The new FIRST Driver Station runs on Windows, macOS and Linux, but the one used at competition must still be Windows.

</details>

<details>
<summary><b>How many CAN buses are there, and how fast are they?</b></summary>

Five, all 8 Mbps CAN FD capable, but wiring and internal limits currently cap them at 5 Mbps, and not every FRC product supports CAN FD. See [CAN bus](/hardware/can-bus).

</details>

<details>
<summary><b>Can I keep using my CANivore?</b></summary>

CANivore support can be installed as a package on the Systemcore. The CANivore stops being a legal CAN bus source in FRC from 2028.

</details>

<details>
<summary><b>Why does my limit switch wiring need to change?</b></summary>

Smart I/O signal pins have a 4.7 kohm pull-down (the roboRIO used pull-ups), so connect the switch between SIGNAL and 3.3 V. See [Wiring differences](/comparison/wiring-differences).

</details>

<details>
<summary><b>I only have six Smart I/O ports. What do I do?</b></summary>

Use CAN-based sensors (encoders, gyros, distance sensors) and motor controllers wherever you can, and plan the port budget early.

</details>

<details>
<summary><b>My SPI gyro (ADIS16448 / ADIS16470 / ADXRS450) is unsupported. What now?</b></summary>

SPI is removed. Use the onboard 400 Hz IMU, CAN or I2C sensors, or third-party IMUs.

</details>

<details>
<summary><b>How do I re-image the Systemcore?</b></summary>

Enter flash mode (alpha: attach USB-C to LINK before applying power; beta / production: hold the CONF button while powering on with USB-C connected), then flash with the imaging tool for your OS. Newer images can also be updated from the web dashboard at `robot.local`. See [First boot and imaging](/setup/first-boot-and-imaging).

</details>

<details>
<summary><b>What is the CONF button?</b></summary>

The config button left of PWR/BRIDGE on beta / production units. Hold it while powering on with USB-C connected to LINK to enter flash mode. See [Ports](/hardware/ports#the-conf-button).

</details>

<details>
<summary><b>What are the default login and Wi-Fi details?</b></summary>

Alpha defaults: Wi-Fi SSID `SYSTEMCORE`, password `PASSWORD`; SSH/SFTP user `systemcore`, password `systemcore`. The shipping image may differ. Change default credentials before a competition network is used.

</details>

<details>
<summary><b>Can I run PhotonVision on the Systemcore?</b></summary>

PhotonVision works unchanged over NetworkTables on a coprocessor. Running it on the Systemcore itself is unlikely in 2027.

</details>

<details>
<summary><b>Is the Systemcore legal in FTC?</b></summary>

It becomes legal in FTC in 2028.

</details>

<details>
<summary><b>Is the onboard IMU accurate?</b></summary>

In team 1736's alpha test it drifted about 5 degrees in 2 minutes of normal driving (12 degrees with heavy spinning). It has improved since.

</details>
