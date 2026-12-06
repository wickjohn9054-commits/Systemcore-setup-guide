---
sidebar_position: 4
title: "Path A: Phoenix Tuner X"
description: Confirm and configure the Kraken X60 with Phoenix Tuner X and a CAN adapter.
---

# Path A: Confirm and Configure the Motor with Phoenix Tuner X

This path uses a CAN adapter and Phoenix Tuner X on a Windows laptop, with no Systemcore needed. It is the proven way to prove the motor works.

1. **Install and connect.** Install Phoenix Tuner X on the Windows laptop and connect the CAN adapter (for a CANivore, enable the **CANivore USB** option in Tuner X).
2. **Power on.** Switch on the main breaker. The Kraken should appear in the Tuner X device list. If it does not, check wiring and termination.
3. **Update firmware.** If prompted, update the device firmware (use **Phoenix 6** firmware). Wait for the green border.

   :::warning Do not remove power during a firmware update

   :::

4. **Set a CAN ID.** Set a unique **CAN ID** (for example 1) and give the device a name. Use the **Blink** button to identify the motor.
5. **Spin it.** Open the device's control or self-test tools. Enable the device and apply a **small voltage (1 to 2 V)**. The shaft should spin freely; the Tuner X plot shows voltage, velocity and current.
6. **Reverse.** Reverse the sign of the voltage to confirm both directions, then return to **0 V** and **disable**.

:::tip Record it

Take a Tuner X screenshot showing firmware version, CAN ID and device name. See [What to record](/kraken-test/results#what-to-record).

:::

Next: [Path B: robot code](/kraken-test/robot-code) or [Results](/kraken-test/results).
