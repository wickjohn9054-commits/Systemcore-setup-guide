---
sidebar_position: 4
title: First Boot and Imaging
description: Step-by-step flashing, first boot, radio setup and first deploy.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# First Boot and Imaging

This page takes a new Systemcore from the box to your first deployed program.

:::info Before you start

- Hardware from the [bill of materials](/setup/bill-of-materials)
- Software from [software prerequisites](/setup/software), including a flashing tool
- A USB-C cable for the **LINK** port

:::

## Step 1: Wire it up

Wire power, radio and RSL per the FRC wiring guide. **Install the M.2 cover.** Follow the [wiring checklist](/setup/wiring#wiring-requirements-checklist).

## Step 2: Enter flash mode

Attach a USB-C cable from your computer to **LINK** **before** applying power. The Systemcore boots into flash mode.

:::warning Order matters

USB-C attached at power-up = flash mode. If you plug in USB-C after power-up, the Systemcore boots normally.

:::

## Step 3: Flash the image

Flash the latest stable image with the imaging tool for your OS. This takes several minutes; faster over-the-air updates are planned.

<Tabs groupId="os">
  <TabItem value="windows" label="Windows" default>

Alpha tool: **Limelight Hardware Manager 2.0.1**. Get it from the [SystemcoreTesting tooling section](https://github.com/wpilibsuite/SystemcoreTesting#tooling).

  </TabItem>
  <TabItem value="macos" label="macOS">

Alpha tool: **Balena Etcher with rpiboot**.

  </TabItem>
</Tabs>

:::caution Tools may change

These are the alpha tools. Check the current **'Imaging your Systemcore'** page before you flash.

:::

<details>
<summary>📺 Watch the imaging steps</summary>

**[Systemcore Flash Tutorial (60 s, official)](https://player.vimeo.com/video/1095423117)** (Vimeo). Shows flash-mode imaging step by step. Newer images can also be updated from the web dashboard at `robot.local`.

</details>

## Step 4: Boot normally

Remove USB and power, then power-cycle normally. Confirm the OLED shows the **IP address** and **team number**.

## Step 5: Set up the radio and Driver Station

Program the radio with the radio configuration tool, then connect the **2027 Driver Station**.

<figure className="doc-figure">
  <img src={require('@site/static/img/slides/slide19.png').default} alt="Slide 19: Enable SystemCore Mode on the VH-109" />
  <figcaption><b>Slide 19, FIRST Wisconsin Systemcore Preview.</b> Tick Enable SystemCore Mode on the VH-109 so the Systemcore gets the 10.TE.AM.2 address.</figcaption>
</figure>

:::warning Enable Systemcore Mode on the VH-109

Tick **Enable SystemCore Mode** on the VH-109 so the Systemcore gets the `10.TE.AM.2` address. Without it most things work, but you get odd connection problems.

:::

## Step 6: Build and deploy

In VS Code, create a **WPILib 2027 project** with the correct team number, then build and deploy. See [Programming](/programming/execution-model).

## Step 7: Verify the LEDs

| LED | Expected |
| --- | --- |
| PWR | Solid green |
| MODE | Solid yellow when disabled |
| STATUS | Off |

✅ If all three match, your Systemcore is ready. Next: [Connecting and networking](/setup/connecting-and-networking) or the [Kraken X60 bench test](/kraken-test/).

If something is wrong, see [Troubleshooting](/troubleshooting).
