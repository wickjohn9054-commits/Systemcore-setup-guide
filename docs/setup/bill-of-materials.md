---
sidebar_position: 1
title: Bill of Materials
description: The hardware you need before you power up a Systemcore.
---

# Hardware Bill of Materials

Gather everything below before you start. Items marked **Required** are needed for a basic working robot control system.

| Component | Status | Notes |
| --- | --- | --- |
| Limelight Systemcore | Required | Includes M.2 cover (must remain installed). Alpha units have no port labels |
| 12 V 18 Ah SLA battery | Required | Legal part numbers are in the FRC Game Manual |
| 120 A main circuit breaker | Required | Main power switch and protection |
| Power distribution: CTRE PDP / PDP 2.0, REV PDH or AndyMark AMPD | Required | PDP has a dedicated Systemcore 12 V connector; PDP 2.0 and AMPD have no built-in current logging in Log Viewer |
| Branch breakers | Required | 10 / 20 / 30 / 40 A depending on load |
| Competition radio (Vivid-Hosting VH-109) | Required | Wi-Fi 6E, 4 Ethernet ports |
| Robot Signal Light | Required | Allen-Bradley 855PB-B12ME522 or AndyMark am-3583; driven directly by the RSL port |
| Ethernet cable and USB-C cable | Required | USB-C into LINK is used for flashing / recovery |
| Motor controllers | Required | SPARK MAX, TalonFX / Kraken, Talon FXS, Victor SPX, SPARK Flex, Thrifty Nova and others |
| Gold-contact mating connectors, ferrules, 18 AWG power and 22 AWG CAN wire | Required | Ferruled wire at Weidmuller terminals; do not mix gold and tin |
| Pneumatics (CTRE PCM or REV Pneumatic Hub) | If used | Controlled over CAN |
| REV Servo Hub / Servo Power Module | If using servos | Servo hub supports 6 servos over USB, RS485 or CAN |
| USB camera (LifeCam HD3000, Limelight) | Optional | USB 3.0 host ports; bandwidth shared |
| Motioncore (BRIDGE), REV Expansion Hub (USB), M.2 module | Optional | BRIDGE is for Motioncore only; M.2 cover must be refitted |

:::tip Stock up on connectors

From the FIRST Wisconsin preview: stock and practise crimping the new latching connectors, and buy extra CAN wire colours (one pair per bus helps).

:::

:::info Choosing power distribution

If you want built-in current logging in Log Viewer, note that the **PDP 2.0 and AMPD do not provide it**. The CTRE PDP has a dedicated 12 V Systemcore connector.

:::

## What the parts look like

<div className="row">
  <div className="col col--4 margin-bottom--md">
    <figure className="doc-figure" style={{margin:0}}>
      <img src={require('@site/static/img/official/components/power-distribution-hub.png').default} alt="REV Power Distribution Hub (PDH)" style={{maxHeight:'180px'}} />
      <figcaption>REV Power Distribution Hub (PDH)</figcaption>
    </figure>
  </div>
  <div className="col col--4 margin-bottom--md">
    <figure className="doc-figure" style={{margin:0}}>
      <img src={require('@site/static/img/official/components/power-distribution-panel.png').default} alt="CTRE Power Distribution Panel (PDP)" style={{maxHeight:'180px'}} />
      <figcaption>CTRE Power Distribution Panel (PDP)</figcaption>
    </figure>
  </div>
  <div className="col col--4 margin-bottom--md">
    <figure className="doc-figure" style={{margin:0}}>
      <img src={require('@site/static/img/official/components/power-distribution-panel-2.png').default} alt="CTRE Power Distribution Panel 2.0" style={{maxHeight:'180px'}} />
      <figcaption>CTRE Power Distribution Panel 2.0</figcaption>
    </figure>
  </div>
  <div className="col col--4 margin-bottom--md">
    <figure className="doc-figure" style={{margin:0}}>
      <img src={require('@site/static/img/official/components/andymark-ampd.jpg').default} alt="AndyMark AMPD" style={{maxHeight:'180px'}} />
      <figcaption>AndyMark AMPD</figcaption>
    </figure>
  </div>
  <div className="col col--4 margin-bottom--md">
    <figure className="doc-figure" style={{margin:0}}>
      <img src={require('@site/static/img/official/components/radio.png').default} alt="Vivid-Hosting VH-109 radio" style={{maxHeight:'180px'}} />
      <figcaption>Vivid-Hosting VH-109 radio</figcaption>
    </figure>
  </div>
  <div className="col col--4 margin-bottom--md">
    <figure className="doc-figure" style={{margin:0}}>
      <img src={require('@site/static/img/official/components/robot-battery.png').default} alt="12 V SLA robot battery" style={{maxHeight:'180px'}} />
      <figcaption>12 V SLA robot battery</figcaption>
    </figure>
  </div>
  <div className="col col--4 margin-bottom--md">
    <figure className="doc-figure" style={{margin:0}}>
      <img src={require('@site/static/img/official/components/rsl-allenbradley.jpg').default} alt="Allen-Bradley Robot Signal Light" style={{maxHeight:'180px'}} />
      <figcaption>Allen-Bradley Robot Signal Light</figcaption>
    </figure>
  </div>
  <div className="col col--4 margin-bottom--md">
    <figure className="doc-figure" style={{margin:0}}>
      <img src={require('@site/static/img/official/components/rsl-andymark.png').default} alt="AndyMark Robot Signal Light" style={{maxHeight:'180px'}} />
      <figcaption>AndyMark Robot Signal Light</figcaption>
    </figure>
  </div>
  <div className="col col--4 margin-bottom--md">
    <figure className="doc-figure" style={{margin:0}}>
      <img src={require('@site/static/img/official/components/talonfx.png').default} alt="CTRE TalonFX (built into the Kraken X60)" style={{maxHeight:'180px'}} />
      <figcaption>CTRE TalonFX (built into the Kraken X60)</figcaption>
    </figure>
  </div>
  <div className="col col--4 margin-bottom--md">
    <figure className="doc-figure" style={{margin:0}}>
      <img src={require('@site/static/img/official/components/servo-hub.png').default} alt="REV Servo Hub" style={{maxHeight:'180px'}} />
      <figcaption>REV Servo Hub</figcaption>
    </figure>
  </div>
</div>

<small>Component images: <a href="https://docs.wpilib.org/en/latest/docs/controls-overviews/control-system-hardware.html">WPILib documentation, Hardware Component Overview</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Product names and logos belong to their manufacturers.</small>

Next: [Software prerequisites](/setup/software).
