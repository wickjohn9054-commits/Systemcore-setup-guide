---
sidebar_position: 7
title: SystemcoreTesting Resources
description: PDFs and images from the SystemcoreTesting repository, with credits.
---

# SystemcoreTesting Resources

The [SystemcoreTesting repository](https://github.com/wpilibsuite/SystemcoreTesting) is where WPILib, Limelight and vendors post alpha and beta information for Systemcore, Motioncore and the A301. This page collects its PDFs and images. They are taken from [mjansen4857/SystemcoreTesting](https://github.com/mjansen4857/SystemcoreTesting), a fork of the official repository.

:::note Credits and licensing

Neither repository publishes a license. Images hosted by Limelight or GitHub are loaded from their original location (not copied), and every item is credited to its source. Contact the guide owner if something should be removed.

:::

## Specification PDFs (Limelight)

| Document | Link |
| --- | --- |
| Systemcore Specification (alpha, 15 June 2025) | [systemcore_specifications_june15_2025_alpha.pdf](https://downloads.limelightvision.io/documents/systemcore_specifications_june15_2025_alpha.pdf) |
| Systemcore and Motioncore Cable Specifications | [systemcore_motioncore_cable_specifications.pdf](https://downloads.limelightvision.io/documents/systemcore_motioncore_cable_specifications.pdf) |

Both PDFs are published by Limelight and linked from the [SystemcoreTesting README](https://github.com/mjansen4857/SystemcoreTesting). This guide's [hardware pages](/hardware/architecture) are based on the Limelight specification (later revision 10/1/2025).

## Alpha vs beta units

Units shipped during the initial FRC alpha test are **alpha** units. Units shipped to FTC alpha testing teams are **beta** units. Alpha units have no port labels. Photos of both are on [What is Systemcore?](/getting-started/what-is-systemcore#photos-of-the-real-unit) and [Ports](/hardware/ports).

## Web dashboard and Driver Station screenshots

The team number and Driver Station screenshots are used in [First boot and imaging](/setup/first-boot-and-imaging#set-your-team-number-and-connect-the-driver-station).

## FTC hybrid configuration

From the repository's [FTC testing guide](https://github.com/mjansen4857/SystemcoreTesting/blob/main/FTC-Testing.md). The hybrid configuration lets FTC teams use Systemcore with familiar motors and batteries. A current FTC battery powers one or more REV Expansion Hubs, which connect motors, servos and encoders. All other sensors connect to the Systemcore, which controls the Expansion Hubs over USB. Additional Expansion Hubs each use their own Systemcore USB port.

<figure className="doc-figure">
  <img src="https://github.com/user-attachments/assets/97420d13-6965-4037-9337-a04ce020e1eb" alt="Block diagram of the FTC hybrid configuration with Systemcore and Expansion Hubs" />
  <figcaption>Hybrid system block diagram. From the <a href="https://github.com/mjansen4857/SystemcoreTesting/blob/main/FTC-Testing.md">SystemcoreTesting FTC testing guide</a>, which notes it was created with Gemini.</figcaption>
</figure>

The Systemcore becomes legal in FTC in 2028 (see the [FIRST Wisconsin preview](/reference/wisconsin-preview)).

## A301 firmware update on Systemcore

From the repository's [A301](https://github.com/mjansen4857/SystemcoreTesting/blob/main/A301.md) and [REV](https://github.com/mjansen4857/SystemcoreTesting/blob/main/REV.md) pages. The A301 must run firmware **27.0.0-prerelease.11 or later**. The recommended way to update it is **REV Hardware Client 2 running directly on the Systemcore**. Because the Systemcore usually has no internet connection, you upload the firmware file to RHC2 with the dialog below.

<figure className="doc-figure">
  <img src={require('@site/static/img/official/a301-update-rhc2.png').default} alt="REV Hardware Client 2 on Systemcore updating A301 firmware" />
  <figcaption>Updating A301 firmware in REV Hardware Client 2 on the Systemcore. Image: <a href="https://github.com/mjansen4857/SystemcoreTesting/blob/main/A301_Update.png">A301_Update.png</a>, SystemcoreTesting repository.</figcaption>
</figure>

The firmware can also be updated from RHC2 on a desktop through a bridging device (SPARK Flex, PDH, and so on), using the download code `a301-alpha`.

## Other pages in the repository

Vendor and tool notes for alpha testers: [AdvantageKit](https://github.com/mjansen4857/SystemcoreTesting/blob/main/AdvantageKit.md), [AdvantageScope](https://github.com/mjansen4857/SystemcoreTesting/blob/main/AdvantageScope.md), [CTRE Phoenix](https://github.com/mjansen4857/SystemcoreTesting/blob/main/CTR-Phoenix.md), [ChoreoLib](https://github.com/mjansen4857/SystemcoreTesting/blob/main/ChoreoLib.md), [Elastic](https://github.com/mjansen4857/SystemcoreTesting/blob/main/Elastic.md), [PathPlannerLib](https://github.com/mjansen4857/SystemcoreTesting/blob/main/PathPlannerLib.md), [REV](https://github.com/mjansen4857/SystemcoreTesting/blob/main/REV.md), [Redux](https://github.com/mjansen4857/SystemcoreTesting/blob/main/Redux.md), [RobotPy](https://github.com/mjansen4857/SystemcoreTesting/blob/main/robotpy.md), [product roadmap](https://github.com/mjansen4857/SystemcoreTesting/blob/main/product-roadmap.md).
