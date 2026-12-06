---
sidebar_position: 2
title: Safety and Equipment
description: Safety rules and the equipment list for the Kraken X60 bench test.
---

# Safety and Equipment

## Safety first

:::danger Read before you start

- **Clamp** the motor body firmly to the bench. Keep hair, sleeves and tools away from the shaft. **Wear safety glasses.**
- **No load** on the shaft for the first test. Do not attach a gearbox, wheel or arm yet.
- Wire with the battery **disconnected** and the main breaker **off**.
- Start at a **low voltage (1 to 2 V)** and increase slowly. Be ready to disable.
- Use a **40 A branch breaker** and appropriately sized wire for the motor power leads (see CTRE and the FRC manual).
- Keep the robot **disabled** on the Driver Station until everyone is clear.

:::

## Equipment

| Item | Notes |
| --- | --- |
| **Kraken X60 (with built-in TalonFX)** | Clamped, shaft free |
| **12 V battery, 120 A main breaker, PDH/PDP, 40 A breaker** | Power path; correct gauge wire |
| **Systemcore + radio (Path B)** | Wired per [Setup](/setup/wiring); CAN to the motor on CAN BUS 0 |
| **CAN adapter such as a CANivore USB (Path A)** | Connects your Windows laptop to the CAN bus |
| **Windows laptop** | Phoenix Tuner X; WPILib 2027 (Path B) |
| **120 ohm CAN terminator** | At the far end of the chain |
| **Ferrules, wire strippers, multimeter** | For clean terminations and checks |

Next: [Wiring](/kraken-test/wiring).
