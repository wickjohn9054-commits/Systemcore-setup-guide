---
sidebar_position: 5
title: FIRST Wisconsin Preview
description: Summary of the FIRST Wisconsin Systemcore Preview slide deck.
---

# FIRST Wisconsin Systemcore Preview

These are the slides from the talk in the [Systemcore Introduction Video](https://www.youtube.com/watch?v=xY0FvZbelJE), presented by **Sam Freund** (PhotonVision lead maintainer) and originally created by **Chris Gerth** and **Cole Hunt**. The deck has 47 slides and is current as of the third quarter of 2026.

📄 **Full PDF:** [`slides/FIRST_Wisconsin_Systemcore_Preview.pdf`](https://github.com/wickjohn9054-commits/Systemcore-setup-guide/blob/main/slides/FIRST_Wisconsin_Systemcore_Preview.pdf)

Key slides are also placed throughout this guide:

| Slide | Topic | Page |
| --- | --- | --- |
| 16 | One mechanism per CAN bus | [CAN bus](/hardware/can-bus#plan-your-bus-split) |
| 17 | OLED screen and status lights | [Indicators](/hardware/indicators-and-peripherals#oled-display) |
| 18 | Four ways to connect | [Connecting](/setup/connecting-and-networking) |
| 19 | Enable SystemCore Mode on the VH-109 | [First boot](/setup/first-boot-and-imaging#step-5-set-up-the-radio-and-driver-station) |
| 33 | What the project importer fixes | [Migration](/programming/migration) |
| 35 | Software and hardware you need | [Software](/setup/software) |
| 38 | New field frame | [Execution model](/programming/execution-model#field-coordinate-frame) |

## Points from the deck that add to this guide

- **Buying one.** Sales opened 18 November to registered teams: one per team at $550. A second unit comes free in the Kit of Parts, and more units go on sale late 2026 or early 2027.
- **2028 rule changes.** The Systemcore becomes legal in FTC in 2028, and the CANivore stops being a legal CAN bus source in FRC from 2028.
- **CAN speed.** All five buses are 8 Mbps CAN FD capable, but wiring and internal limits currently cap them at 5 Mbps, and not every FRC product supports CAN FD. The web UI shows bus status.
- **Connecting.** Use the VH-109, USB-C, Ethernet or Wi-Fi. Turn on Systemcore Mode on the VH-109; without it most things work, but you get odd connection problems.
- **Apps and vision.** Vendors and teams can ship installable .ipk apps. Onboard vision supports up to four USB cameras and the Hailo AI accelerator. Robot code always gets CPU priority. Do not trust the default camera calibrations.
- **Alpha test results (team 1736).** Encoder counts matched the roboRIO to within 1 count in 25,000 edges. The onboard IMU drifted about 5 degrees in 2 minutes of normal driving (12 degrees with heavy spinning). Digital I/O round trip was 10 to 20 ms, slower than the roboRIO, which has an FPGA. Both have improved since.
- **PhotonVision.** It works unchanged over NetworkTables on a coprocessor. Running PhotonVision on the Systemcore itself is unlikely in 2027.
- **Removed tools.** Shuffleboard, SmartDashboard, PathWeaver and RobotBuilder are gone; use Elastic and AdvantageScope for dashboards and Choreo or PathPlanner for paths. RamseteController is replaced by the LTV Unicycle Controller, and MotorController.set() is renamed setThrottle().
- **Driver Station.** The new Driver Station runs on Windows, macOS and Linux, but the one used at competition must still be Windows.
- **What to do now.** Install the 2027 alpha and new Driver Station and run your code in simulation. Stock and practise crimping the new latching connectors, buy extra CAN wire colours, and block out extra software time.

Links from the deck are on the [Resources](/reference/resources) page.
