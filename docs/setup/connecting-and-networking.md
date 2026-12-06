---
sidebar_position: 5
title: Connecting and Networking
description: Four ways to connect, default IP addresses, credentials and the web dashboard.
---

# Connecting and Networking

## Four ways to connect

You can reach the Systemcore through the **VH-109 radio, USB-C, Ethernet or Wi-Fi**.

<figure className="doc-figure">
  <img src={require('@site/static/img/slides/slide18.png').default} alt="Slide 18: four ways to connect" />
  <figcaption><b>Slide 18, FIRST Wisconsin Systemcore Preview.</b> Four ways to connect. The web interface is at robot.local or the IP shown on the screen.</figcaption>
</figure>

The **web interface** is at `robot.local` or the IP shown on the OLED screen.

## Network defaults (alpha test repository)

| Setting | Value |
| --- | --- |
| **Built-in Wi-Fi access point** | SSID `SYSTEMCORE`, password `PASSWORD`, controller IP `172.30.0.1` |
| **USB (LINK) IP** | `172.28.0.1` on Windows; `172.29.0.1` on Linux / macOS |
| **Default login (SSH / SFTP)** | user `systemcore`, password `systemcore` |
| **Ethernet IP** | Shown on the OLED display |
| **Web dashboard** | Hosted on the controller |
| **On the robot radio** | `10.TE.AM.2` with Systemcore Mode enabled on the VH-109 |

:::danger Change default credentials

These are alpha defaults; the shipping image may differ. **Change default credentials before a competition network is used.**

:::

## SSH and SFTP

LIMELIGHT OS hosts a web dashboard, SSH and SFTP for status, logs and file access. For example, over USB on Windows:

```bash
ssh systemcore@172.28.0.1
```

Use the IP that matches how you are connected (see the table above).

## Installing packages

Vendors and teams can ship installable **`.ipk` apps**.

:::tip Video

**[Package Installation Tutorial (30 s, official)](https://player.vimeo.com/video/1095497571)** (Vimeo). How to install packages such as Elastic, AdvantageScope and CANivore support on the Systemcore.

:::

## Onboard vision

From the FIRST Wisconsin preview:

- Onboard vision supports up to **four USB cameras** and the **Hailo AI accelerator**.
- **Robot code always gets CPU priority.**
- Do **not** trust the default camera calibrations.
- **PhotonVision** works unchanged over NetworkTables on a coprocessor. Running PhotonVision on the Systemcore itself is unlikely in 2027.
