---
title: WPILib Zero to Motion
description: WPILib's official setup path for the Systemcore, page by page, with the current release and version requirements.
---

# WPILib Zero to Motion

**[Zero to Motion](https://docs.wpilib.org/en/stable/docs/zero-to-motion/index.html)** is WPILib's official setup path. It covers installing the WPILib software, setting up your Systemcore and preparing it to run robot code. If this guide and Zero to Motion disagree, follow Zero to Motion.

:::info Stable docs, beta software

Zero to Motion is in the **stable** version of the WPILib docs, but the 2027 software it installs is still a **beta**. Check the [WPILib installation guide](https://docs.wpilib.org/en/stable/docs/zero-to-motion/wpilib-setup.html) for the current release before you install.

:::

## The official steps

| Step | Official page | Who needs it | Related page in this guide |
| --- | --- | --- | --- |
| 1 | [Offline Installation Preparation](https://docs.wpilib.org/en/stable/docs/zero-to-motion/offline-installation-preparations.html) | Teams installing without good internet | [Software prerequisites](/setup/software) |
| 2 | [WPILib Installation Guide](https://docs.wpilib.org/en/stable/docs/zero-to-motion/wpilib-setup.html) | Java and C++ teams | [Software prerequisites](/setup/software) |
| 3 | [Python Installation Guide](https://docs.wpilib.org/en/stable/docs/zero-to-motion/python-setup.html) | Python teams | [Python teams](#python-teams), below |
| 4 | [Imaging your Systemcore](https://docs.wpilib.org/en/stable/docs/zero-to-motion/imaging-your-systemcore.html) | Everyone | [First boot and imaging](/setup/first-boot-and-imaging#updating-an-already-imaged-systemcore-from-the-web-dashboard) |
| 5 | [Download RobotPy for Systemcore](https://docs.wpilib.org/en/stable/docs/zero-to-motion/robotpy-systemcore.html) | Python teams | [Python teams](#python-teams), below |

## Match your versions

As of 24 December 2026, the installation guide covers **WPILib 2027.1-1.0-beta**, released 19 December 2026.

| Component | Version for this release |
| --- | --- |
| **Systemcore image** | 2027.1.0-beta (the release is compatible with all 2027.1.xx images) |
| **FIRST Driver Station** | 2027.1.0-beta |
| **Vendor libraries** | Built for the 2027 beta. Alpha 8 vendordeps are **not** compatible |

## Supported computers

- Windows 11, 64-bit
- macOS 15 or later, Intel or Apple silicon
- Ubuntu 26.04 or Debian 13, 64-bit

## Installing WPILib (Java and C++)

1. Download the installer for your OS from the [installation guide](https://docs.wpilib.org/en/stable/docs/zero-to-motion/wpilib-setup.html). It is more than 2 GB.
2. On macOS, install the Xcode Command Line Tools first.
3. Open the download and start the installer: mount the `.iso` on Windows, open the `.dmg` on macOS, or extract the `.tar.gz` on Linux and run `./WPILibInstaller`.
4. Choose **Everything** for a programming computer. **Tools Only** installs the WPILib tools and the JDK without VS Code.
5. For VS Code, choose **Download for this computer only**, unless you are preparing offline installs for other computers.
6. When it finishes, open the **2027 WPILib VS Code**, not another copy of VS Code on the computer.

## Python teams {#python-teams}

RobotPy supports Python 3.12 to 3.15 in 2027, but **only Python 3.15 is available for the Systemcore**.

| Step | Windows | macOS / Linux |
| --- | --- | --- |
| Install RobotPy | `py -3 -m pip install robotpy` | `python3 -m pip install robotpy` |
| Create a project in an empty folder | `py -3 -m robotpy init` | `python3 -m robotpy init` |
| Download Python and packages for the Systemcore | `py -3 -m robotpy sync` | `python3 -m robotpy sync` |

Run `sync` while you have internet. The generated `robot.py` can't be deployed until you add your robot code. `robotpy deploy` then installs Python and your packages on the Systemcore if needed.

*Adapted from the [WPILib documentation](https://docs.wpilib.org/en/stable/docs/zero-to-motion/index.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*

Next: [Software prerequisites](/setup/software).
