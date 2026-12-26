---
sidebar_position: 2
title: Software Prerequisites
description: WPILib 2027, the FIRST Driver Station, vendor libraries, flashing tools and Phoenix Tuner X.
---

# Software Prerequisites

:::tip Official setup path

WPILib's own step-by-step install and imaging instructions are in **[Zero to Motion](https://docs.wpilib.org/en/stable/docs/zero-to-motion/index.html)**. See [WPILib Zero to Motion](/setup/zero-to-motion) for a summary and the versions that must match.

:::

| Item | Requirement / recommendation |
| --- | --- |
| **WPILib 2027 installer** | All-in-one: VS Code, JDK 25, C++23 toolchain, GradleRIO (Gradle 9.4.1), WPILib extension |
| **Development OS** | Windows 11 recommended, macOS, or latest Ubuntu LTS; native Arm64 installers exist |
| **C++ simulation** | Visual Studio 2026 (Windows) or GCC 14.x (Linux) |
| **FIRST Driver Station 2027** | Multi-platform; earlier alpha used the NI Driver Station |
| **Vendor libraries** | 2027-compatible vendordeps (CTRE Phoenix 6, REV, others). 2026 libraries will not work unchanged |
| **Importing 2026 projects** | Use the VS Code importer; it rewrites package names and many API renames |
| **Python (optional)** | RobotPy with `pyproject.toml`; snake_case functions; pyntcore |
| **Tools** | Elastic, AdvantageScope, Glass, OutlineViewer, SysId, WPIcal; Choreo / PathPlanner |
| **Flashing tool** | Alpha: Limelight Hardware Manager 2.0.1 (Windows); Balena Etcher with rpiboot (macOS). Check the current 'Imaging your Systemcore' page |
| **Phoenix Tuner X** | For CTRE devices such as the Kraken X60 (needed for the [Kraken X60 test](/kraken-test/)) |

<figure className="doc-figure">
  <img src={require('@site/static/img/slides/slide35.png').default} alt="Slide 35: software and hardware you need" />
  <figcaption><b>Slide 35, FIRST Wisconsin Systemcore Preview.</b> The four pieces of software and hardware you need. 2026 vendor JSONs do not work with 2027.</figcaption>
</figure>

:::danger 2026 vendor libraries do not work

2026 vendor JSONs do **not** work with 2027. Get the current 2027 vendordep links from the [SystemcoreTesting vendor libraries list](https://github.com/wpilibsuite/SystemcoreTesting#vendor-libraries).

:::

## Install steps

1. Install the **[WPILib 2027 installer](https://github.com/wpilibsuite/allwpilib/releases)** (VS Code, toolchain and simulation GUI), following the official [WPILib Installation Guide](https://docs.wpilib.org/en/stable/docs/zero-to-motion/wpilib-setup.html).
2. Install the **[FIRST Driver Station](https://github.com/wpilibsuite/FirstDriverStation-Public/releases)**, which replaces the NI Game Tools.
3. Install the flashing tool for your OS, such as the **[Limelight Hardware Manager](https://github.com/wpilibsuite/SystemcoreTesting#tooling)**. See [First boot and imaging](/setup/first-boot-and-imaging).
4. Install **Phoenix Tuner X** if you use CTRE devices.
5. Add the 2027 **vendor libraries** to your project (WPILib: *Manage Vendor Libraries*).

:::tip Start in simulation

From the FIRST Wisconsin preview: install the 2027 alpha and new Driver Station and **run your code in simulation** now, before you have hardware.

:::

Next: [Wiring](/setup/wiring).
