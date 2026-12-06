---
sidebar_position: 3
title: Wiring
description: Bench wiring for the Kraken X60 test.
---

# Bench Wiring

<figure className="doc-figure">
  <img src={require('@site/static/img/figures/kraken-bench-wiring.png').default} alt="Bench wiring for the Kraken X60 test" />
  <figcaption><b>Figure 5.</b> Bench wiring for the Kraken X60 test: power path (red), CAN chain with termination (yellow), laptop connection (purple).</figcaption>
</figure>

## Steps

1. **Confirm** the battery is disconnected and the main breaker is off.
2. **Power path:** run battery to the 120 A main breaker, then to the PDH/PDP. Connect the Kraken power leads through a **40 A branch breaker**, observing polarity (V+ / V-).
3. **CAN:** yellow = H, green = L. Run from the Systemcore **CAN BUS 0** terminal (or the CAN adapter) to the Kraken's CAN in, and put a **120 ohm terminator on the far end** of the chain. The Systemcore already has its own termination on each bus.
4. **Systemcore power:** power the Systemcore from the PDH/PDP and verify **PWR is solid green** and **STATUS is off**.
5. **Final check:** double-check that no bare conductors touch and the motor is clamped.

:::tip Double terminator?

The Systemcore end is already terminated. Add **one** terminator at the far end only. A missing or double terminator is a common reason the motor does not appear. See [Troubleshooting](/kraken-test/results#troubleshooting).

:::

Next: choose [Path A (Tuner X)](/kraken-test/tuner-x) or [Path B (robot code)](/kraken-test/robot-code).
