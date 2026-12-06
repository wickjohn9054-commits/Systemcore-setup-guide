---
sidebar_position: 8
title: Onboarding Plan
description: A phased migration and onboarding plan for moving a team to Systemcore.
---

# Onboarding and Migration Plan

| Phase | Actions | Owner |
| --- | --- | --- |
| **1. Prepare tools** | Install WPILib 2027, FIRST Driver Station, vendor libraries; set up dev machines; archive 2026 code on its own branch | Programming lead |
| **2. Learn the platform** | Flash a bench Systemcore, program the radio, run a test drivetrain; read the OpMode and Commands v3 docs; run the WPILib examples | Mentors + students |
| **3. Port the code** | Import the project, fix compile errors using the cheat sheet, move CAN devices to CANPort, replace removed APIs, convert dashboards to Telemetry / Tunables | Programmers |
| **4. Hardware audit** | Count Smart I/O needs, check analog ranges, reverse limit-switch wiring, plan the CAN bus split, choose PDH/PDP and gold-contact connectors | Electrical + programming |
| **5. Verify** | Drive test, IMU orientation, brownout behaviour, CAN utilisation per bus, log review in AdvantageScope | Whole team |
| **6. Train** | Update the curriculum: OpModes, Commands v3, Telemetry / Tunables, new hardware APIs | Mentors |

## Checklists

### Phase 1: Prepare tools

- [ ] [WPILib 2027 and FIRST Driver Station installed](/setup/software)
- [ ] 2027 vendor libraries available
- [ ] Dev machines set up
- [ ] 2026 code archived on its own branch

### Phase 2: Learn the platform

- [ ] [Bench Systemcore flashed](/setup/first-boot-and-imaging)
- [ ] Radio programmed (Systemcore Mode on)
- [ ] Test drivetrain running
- [ ] [OpMode](/programming/opmodes) and [Commands v3](/programming/commands) docs read; WPILib examples run

### Phase 3: Port the code

- [ ] Follow the [migration checklist](/programming/migration#porting-checklist)

### Phase 4: Hardware audit

- [ ] [Smart I/O needs](/hardware/smart-io-and-i2c) counted (six ports)
- [ ] Analog ranges checked (0-3.3 V)
- [ ] Limit switches rewired to the 3.3 V pin
- [ ] [CAN bus split](/hardware/can-bus#plan-your-bus-split) planned
- [ ] PDH/PDP and gold-contact connectors chosen

### Phase 5: Verify

- [ ] Drive test
- [ ] IMU orientation
- [ ] Brownout behaviour
- [ ] CAN utilisation per bus
- [ ] Log review in AdvantageScope

:::tip Block out extra software time

From the FIRST Wisconsin preview: block out extra software time this season.

:::

## Watch: a team that has already migrated

- **[SystemCore Alpha Testing Update, Walton Robotics FRC 2974 (year two)](https://www.youtube.com/watch?v=xeoX19yhlqM)** (YouTube). One team's experience moving its robot to Systemcore.
- **[SystemCore Alpha Testing, 2025 GeorgiaFIRST STEM Symposium (FRC 2974)](https://www.youtube.com/watch?v=3klMJCKpyZM)** (YouTube). The same team's first-year talk. Older; watch after the update above.
