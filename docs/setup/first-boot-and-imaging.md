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

How you enter flash mode depends on your unit. Unlabelled units are alpha; units with printed port labels and a **CONF** button are beta / production.

<Tabs groupId="unit">
  <TabItem value="beta" label="Beta / production (CONF button)" default>

1. Connect a USB-C cable from your computer to **LINK**.
2. **Hold the CONF button** (left of PWR/BRIDGE).
3. Apply power while still holding CONF. The Systemcore boots into flash mode.

  </TabItem>
  <TabItem value="alpha" label="Alpha (no labels)">

Attach a USB-C cable from your computer to **LINK** **before** applying power. The Systemcore boots into flash mode. If you plug in USB-C after power-up, it boots normally.

  </TabItem>
</Tabs>

Source: [SystemcoreTesting, Flash Mode](https://github.com/wpilibsuite/SystemcoreTesting#flash-mode).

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

**[Systemcore Flash Tutorial (60 s, official)](https://player.vimeo.com/video/1095423117)** (Vimeo). Shows flash-mode imaging step by step. Newer images can also be updated from the web dashboard at `robot.local` (see [below](#updating-an-already-imaged-systemcore-from-the-web-dashboard)).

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

### Set your team number and connect the Driver Station

These steps are from the [SystemcoreTesting README](https://github.com/mjansen4857/SystemcoreTesting#accessing-the-web-interface-and-setting-your-team-number).

1. Boot the Systemcore normally and connect over USB-C, Ethernet or Wi-Fi.
2. Open `http://robot.local` in a browser.
3. In the configuration tab, enter your team number and click the red **Change Team Number** button.

<figure className="doc-figure">
  <img src="https://ik.imagekit.io/llimi/controlsystem/teamnumber.png" alt="Systemcore web dashboard team number setting" />
  <figcaption>Setting the team number in the Systemcore web dashboard. Screenshot: Limelight / WPILib, from the <a href="https://github.com/mjansen4857/SystemcoreTesting">SystemcoreTesting</a> README (fork by mjansen4857 of <a href="https://github.com/wpilibsuite/SystemcoreTesting">wpilibsuite/SystemcoreTesting</a>).</figcaption>
</figure>

4. Open the Driver Station and set the same team number. It should now connect to the Systemcore.

<figure className="doc-figure">
  <img src="https://ik.imagekit.io/llimi/controlsystem/dsconnectivity.png" alt="Driver Station showing communications with Systemcore" />
  <figcaption>The Driver Station connected to a Systemcore. Screenshot: Limelight / WPILib, from the <a href="https://github.com/mjansen4857/SystemcoreTesting">SystemcoreTesting</a> README (fork by mjansen4857 of <a href="https://github.com/wpilibsuite/SystemcoreTesting">wpilibsuite/SystemcoreTesting</a>).</figcaption>
</figure>

## Step 6: Build and deploy

In VS Code, create a **WPILib 2027 project** with the correct team number, then build and deploy. See [Programming](/programming/execution-model).

After deploying, the Driver Station should show that robot code is present. You're then ready to enable.

<figure className="doc-figure">
  <img src="https://ik.imagekit.io/llimi/controlsystem/dscode.png" alt="Driver Station showing robot code present" />
  <figcaption>The Driver Station after a successful deploy, showing robot code. Screenshot: Limelight / WPILib, from the <a href="https://github.com/mjansen4857/SystemcoreTesting">SystemcoreTesting</a> README (fork by mjansen4857 of <a href="https://github.com/wpilibsuite/SystemcoreTesting">wpilibsuite/SystemcoreTesting</a>).</figcaption>
</figure>

:::tip Importing existing projects

Once a simple new project works, open your existing robot projects in VS Code. That triggers the importer to create new 2027 projects from them. See [Migration](/programming/migration).

:::

## Step 7: Verify the LEDs

| LED | Expected |
| --- | --- |
| PWR | Solid green |
| MODE | Solid yellow when disabled |
| STATUS | Off |

✅ If all three match, your Systemcore is ready. Next: [Connecting and networking](/setup/connecting-and-networking) or the [Kraken X60 bench test](/kraken-test/).

If something is wrong, see [Troubleshooting](/troubleshooting).

## Updating an already-imaged Systemcore from the web dashboard

Newer images can be updated from the web dashboard at `robot.local` with a `.llupdate` file, without flash mode. The steps below are adapted from the WPILib [Imaging your Systemcore](https://docs.wpilib.org/en/latest/docs/zero-to-robot/step-3/imaging-your-systemcore.html) page.

:::caution Minimum version

If the current image on your Systemcore is **below alpha/beta version 11**, use flash mode with the Limelight Hardware Manager instead ([SystemcoreTesting flash-mode instructions](https://github.com/wpilibsuite/SystemcoreTesting/blob/main/README.md#flash-mode)).

:::

### 1. Download the update file

Go to the [Systemcore releases page](https://github.com/LimelightVision/systemcore-os-public/releases/latest), open **Assets** and download the `.llupdate` file.

<figure className="doc-figure">
  <img src={require('@site/static/img/official/web-ui/llupdate.png').default} alt="Systemcore release page with the .llupdate download highlighted" />
  <figcaption>The Systemcore release page. The <code>.llupdate</code> asset is highlighted. Screenshot: <a href="https://docs.wpilib.org/en/latest/docs/zero-to-robot/step-3/imaging-your-systemcore.html">WPILib documentation</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</figcaption>
</figure>

:::note Alpha or beta unit?

Download the update for your unit. An **unlabelled** Systemcore is an alpha unit; otherwise download the beta `.llupdate`.

:::

### 2. Connect

Connect to the Systemcore over Wi-Fi or USB and open the home page at `robot.local`.

### 3. Open the configure and update tab

Click the **settings** (gear) icon in the left bar.

<figure className="doc-figure">
  <img src={require('@site/static/img/official/web-ui/configuretab.png').default} alt="Systemcore web dashboard home page with the settings tab highlighted" />
  <figcaption>The Systemcore web dashboard home page. The settings tab is highlighted. The top bar shows battery voltage, CPU, RAM and temperature. Screenshot: <a href="https://docs.wpilib.org/en/latest/docs/zero-to-robot/step-3/imaging-your-systemcore.html">WPILib documentation</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</figcaption>
</figure>

### 4. Flash the update

Scroll to **OS Update (.llupdate)**, click **Select File**, choose the file you downloaded, then click **Flash Update**. It takes a few minutes. The checkboxes choose which settings, robot code and vision data are kept.

<figure className="doc-figure">
  <img src={require('@site/static/img/official/web-ui/findos.png').default} alt="OS Update section of the Systemcore configuration page" />
  <figcaption>The OS Update section, with the retain options and the active OS release. Screenshot: <a href="https://docs.wpilib.org/en/latest/docs/zero-to-robot/step-3/imaging-your-systemcore.html">WPILib documentation</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</figcaption>
</figure>

### 5. Confirm it finished

Over USB you see a success message when it finishes. Over Wi-Fi, reconnect after the Systemcore reboots (the last step) and refresh the page.

<figure className="doc-figure">
  <img src={require('@site/static/img/official/web-ui/rebootfinished.png').default} alt="Finished OS update with every step checked" />
  <figcaption>A finished OS update: every step has a check mark. Screenshot: <a href="https://docs.wpilib.org/en/latest/docs/zero-to-robot/step-3/imaging-your-systemcore.html">WPILib documentation</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</figcaption>
</figure>
