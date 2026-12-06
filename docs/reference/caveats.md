---
sidebar_position: 2
title: Caveats and Open Items
description: What is not final, and what to verify before relying on this guide.
---

# Caveats and Open Items

:::warning Read before relying on any number in this guide

:::

- **Alpha status.** The spec is a draft and some limits carry asterisks. WPILib 2027 is in alpha, so APIs may still change.
- **Brownout.** The spec gives two thresholds (6 V and 6.3 V); brownout protection was disabled in Alpha Image 157.
- **Ratings pending.** Operating temperature and shock / vibration ratings are not yet published.
- **Sample code.** Class names and imports may change before kickoff; use the official templates.
- **roboRIO values** are published reference figures, not part of the Limelight spec.
- **Defaults** (IP addresses, credentials, imaging tool) may change in the release image.
- **Vendor support.** Check CTRE, REV and others per device for 2027; third-party CAN control is not provided by WPILib itself.
- **Images.** The block diagram, software stack, capacity chart and Kraken bench wiring figures are schematic drawings built from the specification data. The Systemcore front-panel image, web dashboard screenshots and component photos come from the WPILib documentation (CC BY 4.0); see [Image credits](/reference/image-credits).
- **Videos and slides.** The Systemcore Crash Course Workshop slides could not be read as text (Google Slides needs JavaScript), and one video returned only its description. Their content is not summarized here; review them directly.

:::tip Video

**[NEMC 2026 Panel: Systemcore in the Wild, FRC and FTC Alpha Perspectives](https://www.youtube.com/watch?v=vAV3OSycQvU)** (YouTube). Real problems alpha teams ran into. Useful for setting expectations.

:::
